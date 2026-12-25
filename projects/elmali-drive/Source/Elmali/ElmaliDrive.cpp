#include "ElmaliDrive.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Engine/World.h"
#include "Engine/Font.h"
#include "Components/PrimitiveComponent.h"
#include "Components/AudioComponent.h"
#include "Sound/SoundWaveProcedural.h"
#include "GameFramework/PlayerController.h"
#include "GameFramework/Pawn.h"
#include "GameFramework/SpringArmComponent.h"
#include "Misc/App.h"
#include "Kismet/GameplayStatics.h"
#include "Kismet/KismetSystemLibrary.h"
#include "UObject/ConstructorHelpers.h"
#include "InputCoreTypes.h"
#include "ChaosVehicleMovementComponent.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "UnrealClient.h"
namespace ElmaliRoads
{
    struct FSegment {float X,Y,U,V; int32 Tier; const TCHAR* Title;};
    static const FSegment Lines[] = {
        #include "Streets.inl"
    };
    struct FVisit {const TCHAR* Title; double X,Y,StartX,StartY;};
    // All stops are on the public road near the entrance.
    static const FVisit Stops[]={
        #include "Stops.inl"
    };
    constexpr int32 Count=UE_ARRAY_COUNT(Stops);
    static constexpr int16 Routes[][Count]={
        #include "Routes.inl"
    };
    static_assert(UE_ARRAY_COUNT(Routes)==UE_ARRAY_COUNT(Lines));
    static FVector2D Closest(FVector2D P,const FSegment& R)
    {
        const FVector2D A(R.X,R.Y), D(R.U-R.X,R.V-R.Y);
        return A+D*FMath::Clamp(FVector2D::DotProduct(P-A,D)/FMath::Max(D.SizeSquared(),.0001),0.,1.);
    }
    static const FSegment& FindRoad(FVector2D P)
    {
        double Best=TNumericLimits<double>::Max();
        const FSegment* Result=&Lines[0];
        for (const auto& R:Lines)
        {
            if (FMath::Square(FMath::Max(0., FMath::Abs(P.X-(R.X+R.U)*.5)-FMath::Abs(R.U-R.X)*.5))>Best) continue;
            double D=(P-Closest(P,R)).SizeSquared();
            if (D<Best){Best=D; Result=&R;}
        }
        return *Result;
    }
    // Segment clipping keeps the rotating map inside its frame.
    static bool Clip(FVector2D& A,FVector2D& B,double H)
    {
        double Lo=0., Hi=1.; const FVector2D D=B-A;
        for (int i=0;i<2;++i) {
            if (FMath::Abs(D[i])<.000001) { if (FMath::Abs(A[i])>H) return false; continue; }
            double T=(-H-A[i])/D[i],U=(H-A[i])/D[i];
            Lo=FMath::Max(Lo,FMath::Min(T,U));Hi=FMath::Min(Hi,FMath::Max(T,U));
            if (Lo>Hi) return false;
        }
        B=A+Hi*D; A+=Lo*D;
        return true;
    }
}
AElmaliMode::AElmaliMode()
{
    static ConstructorHelpers::FClassFinder<APawn> Car(TEXT("/Game/VehicleTemplate/Blueprints/SportsCar/BP_VehicleAdvSportsCar"));
    static ConstructorHelpers::FClassFinder<APlayerController> Driver(TEXT("/Game/VehicleTemplate/Blueprints/BP_VehicleAdvPlayerController"));
    if (Car.Succeeded()) DefaultPawnClass=Car.Class;
    if (Driver.Succeeded()) PlayerControllerClass=Driver.Class;
    HUDClass=AElmaliHUD::StaticClass();
}
void AElmaliHUD::BeginPlay()
{
    Super::BeginPlay();
    if (FParse::Param(FCommandLine::Get(),TEXT("ElmaliSelfTest"))) {
        FApp::SetFixedDeltaTime(1./30.);
        FApp::SetUseFixedTimeStep(true);
    }
    Motor=NewObject<USoundWaveProcedural>(this);
    Motor->SetSampleRate(24000);
    Motor->NumChannels=1;
    Motor->Duration=INDEFINITELY_LOOPING_DURATION;
    Motor->bLooping=false;
    Motor->SoundGroup=SOUNDGROUP_Effects;
    EngineNote(0.,false);
    Speaker=UGameplayStatics::SpawnSound2D(this,Motor,.64f,1.f,0.f,nullptr,false,false);
}
void AElmaliHUD::EngineNote(double Speed,bool Gas)
{
    if (!Motor) return;
    const int32 Needed=FMath::Clamp(2880-Motor->GetAvailableAudioByteCount()/2,0,2880);
    if (Needed==0) return;
    const double Target=42.+FMath::Min(126.,Speed*1.97/(1.+FMath::FloorToDouble(Speed/54.)*.48))+(Gas?18.:0.);
    int16 Samples[2880];
    for(int32 I=0;I<Needed;++I)
    {
        Tone+=(Target-Tone)*.00038;
        Phase+=Tone*UE_TWO_PI/24000.;
        if (Phase>UE_TWO_PI*2.) Phase-=UE_TWO_PI*2.;
        double V=(FMath::Sin(Phase)+.34*FMath::Sin(Phase*2.0)+.24*FMath::Sin(Phase*3.)+.15*FMath::Sin(Phase*.5))*(Gas?2350.:1050.);
        V+=(Noise.FRand()-.5)*(120.+FMath::Min(Speed,160.)*5.);
        Samples[I]=(int16)V;
    }
    Motor->QueueAudio((uint8*)Samples,Needed*2);
}
void AElmaliHUD::EndPlay(const EEndPlayReason::Type Reason)
{
    if (Speaker) Speaker->Stop();
    Super::EndPlay(Reason);
}
void AElmaliHUD::ReturnToRoad(APawn* Car,bool FromStart,int32 Approach)
{
    using namespace ElmaliRoads;
    FVector2D P=FromStart ? FVector2D(-31.1056,-127.6854) : FVector2D(Car->GetActorLocation())*.01;
    if (Approach>=0 && Approach<Count) P=FVector2D(Stops[Approach].StartX,Stops[Approach].StartY);
    const auto& R=FindRoad(P);
    if (!FromStart) P=Closest(P,R);
    FVector At(P.X*100.,P.Y*100.,0.);
    FHitResult Hit;
    FCollisionQueryParams Q(SCENE_QUERY_STAT(ElmaliRoad),true,Car);
    if(GetWorld()->LineTraceSingleByChannel(Hit,At+FVector(0,0,200000),At-FVector(0,0,150000),ECC_Visibility,Q))
    {
        At.Z=Hit.ImpactPoint.Z+22.;
        if (UPrimitiveComponent* Root=Cast<UPrimitiveComponent>(Car->GetRootComponent())) {
            Root->SetPhysicsLinearVelocity(FVector::ZeroVector);
            Root->SetPhysicsAngularVelocityInDegrees(FVector::ZeroVector);
        }
        const double Heading=FMath::RadiansToDegrees(FMath::Atan2(R.V-R.Y,R.U-R.X));
        const FRotator Rotation=FRotationMatrix::MakeFromZX(Hit.ImpactNormal,FRotator(0,Heading,0).Vector()).Rotator();
        Car->SetActorLocationAndRotation(At,Rotation,false,nullptr,ETeleportType::TeleportPhysics);
        LastPosition=P;
    }
}
// Optional repeatable offline test. No file output or automated input during normal play.
void AElmaliHUD::DriveCheck(APawn* Car)
{
    ++CheckFrame;
    auto* C=Car->FindComponentByClass<UChaosVehicleMovementComponent>();
    if(C) {
        C->SetThrottleInput(CheckFrame>65 && CheckFrame<160 ? .72f : 0.f);
        C->SetBrakeInput(CheckFrame>=160 && CheckFrame<210 ? .8f : 0.f);
        C->SetSteeringInput(CheckFrame>130 && CheckFrame<139 ? -.18f : 0.f);
    }
    if(CheckFrame==205) {Large=true;Selected=1;}
    if(CheckFrame==246) {Large=false;Help=true;ReturnToRoad(Car,true);}
    if(CheckFrame==290) {Help=false;Selected=2;}
    if(CheckFrame==296) ReturnToRoad(Car,false,2);
    if(CheckFrame==355) {Selected=1;ReturnToRoad(Car,false,1);}
    if(CheckFrame==414) {
        Selected=2;
        Car->SetActorLocation(FVector(-38300,-55300,2770),false,nullptr,ETeleportType::TeleportPhysics);
        ReturnToRoad(Car,false);
    }
    if(CheckFrame==478) {Selected=5;ReturnToRoad(Car,false,5);}
    if(CheckFrame==535) {Selected=0;ReturnToRoad(Car,false,0);}
    if(CheckFrame==585) {Selected=3;ReturnToRoad(Car,false,3);}
    if(CheckFrame==635) {Selected=4;ReturnToRoad(Car,false,4);}
    if(CheckFrame==677) {Large=true;CloseMap=true;Selected=8;}
    if(CheckFrame==702 || CheckFrame==762 || CheckFrame==822){
        Large=false;
        Selected=6+(CheckFrame-702)/60;
        ReturnToRoad(Car,false,Selected);
    }
    if(CheckFrame==882) {ReturnToRoad(Car,true);Selected=7;Large=true;CloseMap=false;}
    if(CheckFrame==1 || CheckFrame%20==0) {
        const auto Folder=FPaths::ProjectSavedDir();
        IFileManager::Get().MakeDirectory(*Folder,true);
        const auto Line=FString::Printf(TEXT("%d %s %.1f km/h - target %d - map %d - audio %d\n"),CheckFrame,*Car->GetActorLocation().ToString(),Car->GetVelocity().Size()*.036,Selected,(int32)Large,(int32)(Speaker!=nullptr));
        FFileHelper::SaveStringToFile(Line,*(Folder/TEXT("SurusTesti.txt")),FFileHelper::EEncodingOptions::ForceUTF8WithoutBOM,&IFileManager::Get(),CheckFrame==1?0:FILEWRITE_Append);
    }
    if(CheckFrame==60 || CheckFrame==158 || CheckFrame==217 || CheckFrame==278 || CheckFrame==346 || CheckFrame==406 || CheckFrame==464 || CheckFrame==526 || CheckFrame==573 || CheckFrame==615 || CheckFrame==671 || CheckFrame==682 || CheckFrame==750 || CheckFrame==810 || CheckFrame==870 || CheckFrame==912) {
        FScreenshotRequest::RequestScreenshot(FString::Printf(TEXT("Elmali_%03d.png"),CheckFrame),true,false);
    }
    if(CheckFrame==925) UKismetSystemLibrary::QuitGame(this,GetOwningPlayerController(),EQuitPreference::Quit,false);
}
void AElmaliHUD::DrawHUD()
{
    using namespace ElmaliRoads;
    Super::DrawHUD();
    APlayerController* PC=GetOwningPlayerController();
    APawn* Car=PC?PC->GetPawn():nullptr;
    if(!Canvas || !Car || !GEngine) return;
    const bool Reframe=PC->WasInputKeyJustPressed(EKeys::C);
    if (ConfiguredCar.Get()!=Car || Reframe) {
        const bool Initial=ConfiguredCar.Get()!=Car;
        if(Reframe)Wide=!Wide;
        ConfiguredCar=Car;
        TInlineComponentArray<USpringArmComponent*> Arms;
        Car->GetComponents(Arms);
        for (auto* Arm : Arms) if (Arm->TargetArmLength>280.f) {
            Arm->TargetArmLength=Wide?815.f:603.f;
            if(Initial)Arm->TargetOffset.Z+=35.f;
            Arm->CameraLagMaxDistance=75.f;
        }
        if(Initial)ReturnToRoad(Car,true);
    }
    static const bool bVerify=FParse::Param(FCommandLine::Get(),TEXT("ElmaliSelfTest"));
    if(bVerify) DriveCheck(Car);
    auto Press=[PC](FKey K){return PC->WasInputKeyJustPressed(K);};
    if(Press(EKeys::M)){Large=!Large;Help=false;}
    if(Large && Press(EKeys::G))CloseMap=!CloseMap;
    if(Large) {
        const FKey Choices[]={EKeys::One,EKeys::Two,EKeys::Three,EKeys::Four,EKeys::Five,EKeys::Six,EKeys::Seven,EKeys::Eight,EKeys::Nine};
        static_assert(UE_ARRAY_COUNT(Choices)==Count);
        for(int i=0;i<Count;i++) if(Press(Choices[i])){
            Selected=i; Large=false; ReturnToRoad(Car,false,i); break;
        }
    }
    if(Press(EKeys::H)||Press(EKeys::F1))Help=!Help;
    if(Press(EKeys::N))Selected=(Selected+1)%(Count+1);
    if(Press(EKeys::V)){Quiet=!Quiet;if(Speaker)Speaker->SetVolumeMultiplier(Quiet?0.f:.64f);}
    if(Press(EKeys::R) || Press(EKeys::Home)) ReturnToRoad(Car,PC->WasInputKeyJustPressed(EKeys::Home));
    const double V=Car->GetVelocity().Size()*0.036;
    EngineNote(V,PC->IsInputKeyDown(EKeys::W)||PC->IsInputKeyDown(EKeys::Up));
    ExitHeld=PC->IsInputKeyDown(EKeys::Escape)?ExitHeld+GetWorld()->GetDeltaSeconds():0.f;
    if(ExitHeld>1.25f){UKismetSystemLibrary::QuitGame(this,PC,EQuitPreference::Quit,false);return;}
    const FVector2D P=FVector2D(Car->GetActorLocation())*.01;
    if(!LastPosition.IsNearlyZero()&&(P-LastPosition).Size()<20.)Journey+=(P-LastPosition).Size();
    LastPosition=P;
    if(P.X< -3020 || P.X>3800 || P.Y>3490 || P.Y< -2490 || Car->GetActorLocation().Z< -50000)ReturnToRoad(Car,false);
    const double Now=GetWorld()->GetTimeSeconds();
    for(int i=0;i<Count;i++) if(!(Seen&(1<<i)) && (P-FVector2D(Stops[i].X,Stops[i].Y)).Size()<27.) {
        Seen|=1<<i; Message=FString::Printf(TEXT("%s   |   %d / %d"),Stops[i].Title,(int)FPlatformMath::CountBits((uint64)Seen),Count);
        MessageUntil=Now+3.5;
        if(i==Selected) {
            Selected++;
            while(Selected<Count && (Seen&(1<<Selected)))Selected++;
        }
    }
    const FLinearColor Panel(.012,.027,.041,.91),White(.96,.96,.9,1),Blue(.28,.84,.75,1),Amber(1.,.53,.149,1),Grey(.53,.63,.7,1);
    const float W=Canvas->SizeX,H=Canvas->SizeY,S=FMath::Clamp(FMath::Min(W/1280.f,H/720.f),.69f,2.8f);
    UFont* Font=GEngine->GetMediumFont();
    auto Text=[&](FString T,double X,double Y,FLinearColor C,float Scale=1.f){
        DrawText(T,C,X,Y,Font,S*Scale,false);
    };
    auto Line=[&](FVector2D A,FVector2D B,FLinearColor C,float Width){DrawLine(A.X,A.Y,B.X,B.Y,C,Width*S);};
    const float Size=Large?FMath::Min(H*.72f,W*.61f):178*S,Half=Size*.5f;
    const FVector2D Mid=Large?FVector2D(W*.5,H*.48):FVector2D(22*S+Half,H-53*S-Half);
    const float X0=Mid.X-Half,Y0=Mid.Y-Half;
    const auto& R=FindRoad(P);
    FString Street(R.Title);
    if (Street.Len()>26) Street=Street.Left(25)+TEXT("…");
    DrawRect(Panel,X0-3*S,Y0-28*S,Size+6*S,Size+59*S);
    DrawRect(FLinearColor(.025,.079,.094,.94),X0,Y0,Size,Size);
    DrawRect(Blue,X0-3*S,Y0-28*S,3*S,28*S);
    Text(TEXT("ELMALI"),X0+5*S,Y0-24*S,White,1.04f);
    Text(FString::Printf(TEXT("%.1f km"),Journey/1000),X0+Size-65*S,Y0-23*S,Blue,.90f);
    double Zoom=Large ? Size/(CloseMap?975.:7000.):Size/415.;
    FVector2D Front(Car->GetActorForwardVector());Front.Normalize();
    const FVector2D Right(-Front.Y,Front.X);
    auto ProjectMap=[&](FVector2D A){
        if(Large)return (A-(CloseMap?P:FVector2D(375,500)))*Zoom;
        const auto D=A-P;return FVector2D(FVector2D::DotProduct(Right,D),-FVector2D::DotProduct(Front,D))*Zoom;
    };
    for(const auto& Road:Lines){
        if(!Large && (FMath::Min(Road.X,Road.U)>P.X+310 || FMath::Max(Road.X,Road.U)<P.X-310 || FMath::Min(Road.Y,Road.V)>P.Y+310 || FMath::Max(Road.Y,Road.V)<P.Y-310))continue;
        auto A=ProjectMap({Road.X,Road.Y}), B=ProjectMap({Road.U,Road.V});
        if(!Clip(A,B,Half-2*S)) continue;
        auto Color=Road.Tier==2?FLinearColor(.58,.72,.73,1):FLinearColor(.17,.32,.38,.96);
        Line(A+Mid,B+Mid,Color,(Large?.58:1.)*(Road.Tier==2?2.7:1.43));
    }
    double RouteMetres=0.;
    if(Selected<Count) {
        int32 Edge=static_cast<int32>(&R-Lines);
        auto Point=Closest(P,R);
        if(Routes[Edge][Selected]) {
            RouteMetres=(Point-P).Size();
            for(int32 Hop=0;Hop<UE_ARRAY_COUNT(Lines);++Hop) {
                const int32 Next=Routes[Edge][Selected];
                const auto& E=Lines[Edge];
                const auto End=Next>0?FVector2D(E.U,E.V):FVector2D(E.X,E.Y);
                auto A=ProjectMap(Point),B=ProjectMap(End);
                if(Clip(A,B,Half-3*S))Line(A+Mid,B+Mid,Amber,Large?2.7f:3.9f);
                RouteMetres+=(Point-End).Size();
                if(FMath::Abs(Next)==32767 || !Next)break;
                Edge=FMath::Abs(Next)-1;
                Point=End;
            }
        }
    }
    for(int i=0;i<Count;i++){
        auto Vp=ProjectMap({Stops[i].X,Stops[i].Y});
        float Radius=FMath::Max(FMath::Abs(Vp.X),FMath::Abs(Vp.Y));
        if(Radius>Half-7*S){if(i!=Selected)continue; Vp*=((Half-7*S)/Radius);}
        auto Q=Mid+Vp;
        DrawRect(i==Selected?Amber:Blue,Q.X-3*S,Q.Y-3*S,6*S,6*S);
        if(Large && (CloseMap || i==Selected)){
            DrawRect(Panel,Q.X+3*S,Q.Y-14*S,14*S,16*S);
            Text(FString::FromInt(i+1),Q.X+6*S,Q.Y-14*S,i==Selected?Amber:White,.86f);
        }
    }
    FVector2D Player=ProjectMap(P)+Mid;
    FVector2D F=(Large?Front:FVector2D(0.,-1.))*S,SD(-F.Y,F.X);
    Line(Player+F*8.,Player-F*6.+SD*5.,White,3.3);
    Line(Player+F*8.,Player-F*6.-SD*5.,White,3.3);
    Line(Player+F*5.,Player-F*3.,Amber,3.);
    Text(Large?TEXT("M   Kapat        G   Yakın / genel        N   Hedef seç"):Street,X0+5*S,Y0+Size+5*S,White,.9f);
    DrawRect(Panel,19*S,17*S,265*S,56*S);
    DrawRect(Amber,19*S,17*S,3*S,56*S);
    if (Selected<Count){
        const bool HasPath=RouteMetres>0.;
        double Metres=HasPath?RouteMetres:(P-FVector2D(Stops[Selected].X,Stops[Selected].Y)).Size();
        Text(FString::Printf(TEXT("N   /   %s      %.0f m"),HasPath?TEXT("ROTA"):TEXT("KUŞ UÇUŞU"),Metres),32*S,23*S,Amber,.79f);
        Text(Stops[Selected].Title,32*S,42*S,White,1.08f);
    } else {
        Text(TEXT("SERBEST SÜRÜŞ"),32*S,23*S,Blue,.89f);
        Text(TEXT("N  /  Yeni hedef seç"),32*S,43*S,White,.95f);
    }
    if(Large){
        const float Left=FMath::Max(7*S,X0-201*S);
        const float Top=Y0+Size-255*S;
        DrawRect(Panel,Left,Top,191*S,255*S);
        DrawRect(Blue,Left,Top,3*S,24*S);
        Text(TEXT("1 – 9   HIZLI ULAŞIM"),Left+11*S,Top+5*S,Blue,.87f);
        for(int i=0;i<Count;++i){
            Text(FString::Printf(TEXT("%d    %s"),i+1,Stops[i].Title),Left+11*S,Top+(32+i*24)*S,i==Selected?Amber:White,.92f);
            if(Seen&(1<<i))DrawRect(Blue,Left+175*S,Top+(37+i*24)*S,6*S,6*S);
        }
        Text(CloseMap?TEXT("YAKIN  /  K"):TEXT("GENEL  /  K"),X0+Size*.42,Y0-23*S,Grey,.84f);
        DrawRect(Panel,X0-3*S,Y0+Size+31*S,Size+6*S,20*S);
        Text(TEXT("© OpenStreetMap contributors  •  ODbL"),X0+6*S,Y0+Size+32*S,Grey,.75f);
    }
    if (Now<MessageUntil || ExitHeld>.1f) {
        DrawRect(Panel,W*.5-157*S,18*S,314*S,41*S);
        Text(ExitHeld>.1f?TEXT("Çıkmak için ESC tuşunu basılı tut"):Message,W*.5-145*S,28*S,Blue,.98f);
    }
    if(Help){
        const TCHAR* Instructions[]={TEXT("SÜRÜŞ  /  ELMALI"),TEXT("W S    Gaz, fren ve geri vites"),TEXT("A D    Direksiyon"),TEXT("Boşluk    El freni"),TEXT("Tab    Kamera     L    Farlar"),TEXT("M    Harita      N    Hedef değiştir"),TEXT("R    Yola dön     Home    Başlangıç"),TEXT("V    Motor sesi     H    Yardım"),TEXT("Esc    Çıkmak için basılı tut")};
        DrawRect(Panel,W-320*S,18*S,303*S,277*S);
        Text(TEXT("C    Takip kamerası mesafesi"),W-305*S,262*S,White,.94f);
        for(int i=0;i<9;i++)Text(Instructions[i],W-305*S,(28+26*i)*S,i?White:Blue,.94f);
    }else{
        DrawRect(Panel,W-222*S,17*S,204*S,32*S);
        Text(TEXT("M   Harita      H   Yardım"),W-211*S,24*S,White,.89f);
    }
}

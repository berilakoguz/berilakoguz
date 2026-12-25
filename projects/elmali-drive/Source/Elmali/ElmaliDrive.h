#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "GameFramework/HUD.h"
#include "ElmaliDrive.generated.h"

class USoundWaveProcedural;
class UAudioComponent;

UCLASS()
class ELMALI_API AElmaliMode : public AGameModeBase
{
    GENERATED_BODY()
public:
    AElmaliMode();
};

UCLASS()
class ELMALI_API AElmaliHUD : public AHUD
{
    GENERATED_BODY()
public:
    virtual void BeginPlay() override;
    virtual void DrawHUD() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;
private:
    void EngineNote(double Speed, bool Gas);
    void ReturnToRoad(APawn* Car, bool FromStart, int32 Approach=-1);
    void DriveCheck(APawn* Car);
    int32 CheckFrame=0;
    UPROPERTY(Transient) TObjectPtr<USoundWaveProcedural> Motor;
    UPROPERTY(Transient) TObjectPtr<UAudioComponent> Speaker;
    bool Large=false, Help=false, Quiet=false, CloseMap=false, Wide=false;
    TWeakObjectPtr<APawn> ConfiguredCar;
    double Phase=0., Tone=45., Journey=0.;
    FRandomStream Noise{725};
    FVector2D LastPosition=FVector2D::ZeroVector;
    int32 Selected=0, Seen=0;
    float MessageUntil=0.f, ExitHeld=0.f;
    FString Message;
};

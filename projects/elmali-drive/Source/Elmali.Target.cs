using UnrealBuildTool;

public class ElmaliTarget : TargetRules
{
    public ElmaliTarget(TargetInfo target) : base(target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.V6;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_7;
        ExtraModuleNames.Add("Elmali");
    }
}

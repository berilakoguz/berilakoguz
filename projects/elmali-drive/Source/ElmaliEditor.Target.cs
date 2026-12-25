using UnrealBuildTool;

public class ElmaliEditorTarget : TargetRules
{
    public ElmaliEditorTarget(TargetInfo target) : base(target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.V6;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_7;
        ExtraModuleNames.Add("Elmali");
    }
}

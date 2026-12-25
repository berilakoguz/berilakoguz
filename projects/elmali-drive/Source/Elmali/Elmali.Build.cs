using UnrealBuildTool;

public class Elmali : ModuleRules
{
    public Elmali(ReadOnlyTargetRules target) : base(target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new [] {"Core","CoreUObject","Engine","InputCore","EnhancedInput","ChaosVehicles"});
    }
}

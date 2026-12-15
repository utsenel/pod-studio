package com.podstudio.mobile;

public final class FreeOpenRouterPolicyTest {
    private static int checks;
    private static void check(boolean value){if(!value)throw new AssertionError("check "+(checks+1));checks++;}
    public static void main(String[] args){
        String key="sk-or-v1-"+"a".repeat(64);
        check(FreeOpenRouterPolicy.validKey(key));
        check(!FreeOpenRouterPolicy.validKey("bad"));
        check(!FreeOpenRouterPolicy.validKey(key+"\n"));
        check(!FreeOpenRouterPolicy.validKey(null));
        check(FreeOpenRouterPolicy.allowedProvider("openrouter"));
        check(!FreeOpenRouterPolicy.allowedProvider("openai"));
        check(FreeOpenRouterPolicy.MODEL.equals("openrouter/free"));
        check(FreeOpenRouterPolicy.ENDPOINT.equals("https://openrouter.ai/api/v1/chat/completions"));
        check(FreeOpenRouterPolicy.safeAnswer("valid output",key));
        check(!FreeOpenRouterPolicy.safeAnswer(key,key));
        check(!FreeOpenRouterPolicy.safeAnswer("sk-or-v1-unknown",key));
        check(!FreeOpenRouterPolicy.safeAnswer(" ",key));
        check(!FreeOpenRouterPolicy.safeAnswer("a".repeat(16001),key));
        check(FreeOpenRouterPolicy.mayCall(10000000,0,0,0));
        check(!FreeOpenRouterPolicy.mayCall(10000000,9999000,9990000,1));
        check(!FreeOpenRouterPolicy.mayCall(10000000,9990000,9900000,20));
        check(FreeOpenRouterPolicy.mayCall(10000000,9990000,6000000,20));
        check(!FreeOpenRouterPolicy.mayCall(10000000,10001000,9900000,1));
        System.out.println(checks+" checks passed");
    }
}

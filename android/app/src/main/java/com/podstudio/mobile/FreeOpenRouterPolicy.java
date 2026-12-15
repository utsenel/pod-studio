package com.podstudio.mobile;

final class FreeOpenRouterPolicy {
    static final String ORIGIN="https://openrouter.ai";
    static final String ENDPOINT=ORIGIN+"/api/v1/chat/completions";
    static final String MODEL="openrouter/free";
    static boolean validKey(String key){return key!=null&&key.matches("sk-or-v1-[A-Za-z0-9_-]{20,256}");}
    static boolean allowedProvider(String provider){return "openrouter".equals(provider);}
    static boolean safeAnswer(String answer,String key){return answer!=null&&!answer.trim().isEmpty()&&answer.length()<=16000&&validKey(key)&&!answer.contains(key)&&!answer.contains("sk-or-v1-");}
    static boolean requiresJson(String prompt){return prompt!=null&&(prompt.startsWith("POD_JSON_PROBE_V1. ")||prompt.startsWith("POD_VECTOR_ART_V1. ")||prompt.contains("\nPOD_SINGLE_LISTING_V1. "));}
    static boolean incomplete(String reason){return reason!=null&&!"stop".equals(reason);}
    static boolean rejectOutput(String reason,boolean refused,boolean toolCalls,boolean functionCall){return incomplete(reason)||refused||toolCalls||functionCall;}
    static boolean mayCall(long now,long last,long window,int count){
        return now>=0&&last>=0&&window>=0&&count>=0&&now>=last&&now>=window
            &&(last==0||now-last>=3000)&&(now-window>=3600000||count<20);
    }
    private FreeOpenRouterPolicy(){}
}

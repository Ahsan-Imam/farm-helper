import twilio from "twilio";

export async function POST(req: Request) {
  // Twilio sends data as URL-encoded form data
  const formData = await req.formData();
  const speechResult = formData.get("SpeechResult") as string;
  const confidence = formData.get("Confidence") as string;

  console.log(`[Twilio Webhook] Received Speech: "${speechResult}" with confidence ${confidence}`);

  const VoiceResponse = twilio.twiml.VoiceResponse;
  const twiml = new VoiceResponse();

  let botReply = "";

  if (speechResult) {
    // ----------------------------------------------------------------------
    // STUB: LLM Processing Mock
    // In production, you would pass `speechResult` to OpenAI/Claude here
    // to determine the optimal agricultural advice.
    // ----------------------------------------------------------------------
    const isWheat = speechResult.toLowerCase().includes("गेहूं") || speechResult.toLowerCase().includes("wheat") || speechResult.toLowerCase().includes("gehu");
    const isYellow = speechResult.toLowerCase().includes("पीला") || speechResult.toLowerCase().includes("yellow");

    if (isWheat || isYellow) {
      // "It seems there might be a nitrogen deficiency or rust in your wheat crop. We recommend applying urea..."
      botReply = "समझ गया। आपकी फसल का रंग पीला पड़ना नाइट्रोजन की कमी या फफूंद का संकेत हो सकता है। कृपया थोड़ी यूरिया का छिड़काव करें, और अधिक जानकारी के लिए अपने स्मार्ट किसान डैशबोर्ड पर फोटो अपलोड करें।";
    } else {
      // Generic fallback advice
      botReply = "आपकी समस्या दर्ज कर ली गई है। हमारे कृषि विशेषज्ञ जल्द ही आपके डैशबोर्ड पर समाधान भेजेंगे।";
    }
  } else {
    // No speech transcribed
    botReply = "क्षमा करें, हम आपकी बात समझ नहीं पाए।";
  }

  // Reply back to the caller in Hindi
  twiml.say({ language: "hi-IN" }, botReply);

  // Hang up the call
  twiml.hangup();

  return new Response(twiml.toString(), {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}

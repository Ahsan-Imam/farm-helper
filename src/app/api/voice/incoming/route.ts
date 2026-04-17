import twilio from "twilio";

export async function POST(req: Request) {
  // Use Twilio's TwiML builder
  const VoiceResponse = twilio.twiml.VoiceResponse;
  const twiml = new VoiceResponse();

  // The <Gather> verb is used to collect user speech. 
  // We point 'action' to our processing route where Twilio will post the transcribed speech or recording URL.
  const gather = twiml.gather({
    input: ["speech"],
    action: "/api/voice/process",
    method: "POST",
    language: "hi-IN", // Hindi fallback for the MVP
    speechTimeout: "auto",
  });

  // Greet the farmer in Hindi: "Welcome to Bluenova Agri. Please tell us your crop problem."
  gather.say(
    { language: "hi-IN" },
    "ब्लूनोवा एग्री में आपका स्वागत है। कृपया अपनी फसल की समस्या बताएं।"
  );

  // If the user doesn't say anything, Twilio will continue to this line instead of submitting the Gather.
  twiml.say(
    { language: "hi-IN" },
    "हमें आपकी आवाज़ नहीं मिली। कृपया बाद में फिर से कॉल करें। धन्यवाद।" // We didn't catch your voice. Call later. Thanks.
  );

  return new Response(twiml.toString(), {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}

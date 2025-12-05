'use client'

import Link from "next/link"

export default function SecretEncryptedChatPage() {
  return (
    <div className="space-y-16 px-4 md:px-16 pt-20 md:pt-32 text-white">
      
      {/* TITLE + SUBTITLE */}
      <section className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Secret Encrypted Chat
        </h1>

        <p className="text-lg md:text-xl text-gray-300">
          Built with: <span className="text-red-500 font-semibold">Python | Django | WebRTC | MediaPipe</span>
        </p>
      </section>

      {/* VIDEO */}
      <div className="w-full max-w-3xl aspect-video">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover rounded-lg"
        >
          <source src="/tech/crypted_mediapipe_chat.mp4" type="video/mp4" />
        </video>
      </div>

      {/* DESCRIPTION */}
      <section className="max-w-3xl space-y-6 text-base md:text-lg leading-relaxed">
<p>
  Secret Encrypted Chat is a multimodal interaction system that embeds a 
  client-side encrypted chat interface behind a gesture-verification pipeline. 
  The workflow begins in a standard restaurant ordering UI; once the user 
  proceeds to payment, the system redirects them to a decoy “captcha” layer 
  that initializes a real-time video stream in the browser.
</p>

<p>
  Using MediaPipe’s body-landmark detection model, the video feed is processed 
  frame-by-frame to extract skeletal keypoints. These landmarks are mapped into 
  a normalized coordinate space and evaluated against a custom gesture classifier. 
  Only when the user performs the required movement with sufficient confidence 
  does the pipeline authorize the next stage.
</p>

<p>
  Upon successful verification, the interface reveals a hidden communication 
  module. All message handling — key generation, encryption, and decryption — is 
  executed entirely on the client using browser-side cryptography. No plaintext 
  ever touches a server, and no message history is stored or recoverable.
</p>

<p>
  The result is a secure, front-end-only encrypted chat system gated behind a 
  computer-vision gesture challenge, combining real-time pose estimation with 
  zero-trust messaging architecture.
</p>

      </section>

 {/* BUTTONS */}
<div className="flex flex-col items-start space-y-4 pt-4">

  <Link
    href="https://github.com/lilarouge/Crypto_Chat/tree/main/mysite"
    target="_blank"
  >
    <button className="px-7 py-3.5 bg-red-600 hover:bg-red-700 rounded-md font-semibold text-lg transition">
      View Code on GitHub
    </button>
  </Link>

  <Link
    href="/tech"
    className="group inline-flex items-center space-x-2 cursor-pointer"
  >
    <span className="text-3xl font-bold text-[#bb0000] group-hover:text-red-600 transition">
      ←
    </span>
    <span className="text-[#bb0000] text-lg md:text-xl font-semibold group-hover:text-red-600 transition">
      Back to projects
    </span>
  </Link>

</div>


    </div>
  )
}

"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import HUDPanel from "./HUDPanel";
import { Terminal, Send, Copy, Check, CornerDownLeft } from "lucide-react";

// Form validation schema with Zod
const contactSchema = z.object({
  name: z.string().min(2, { message: "IDENT_REQ: Name must be at least 2 chars." }),
  email: z.string().email({ message: "EMAIL_INVALID: Enter valid routing email." }),
  message: z.string().min(10, { message: "BODY_SHORT: Message must be at least 10 chars." }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [isCopied, setIsCopied] = useState(false);
  const [terminalState, setTerminalState] = useState<"idle" | "sending" | "success">("idle");
  const [sentData, setSentData] = useState<ContactFormValues | null>(null);
  const [simulatedTime, setSimulatedTime] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("penugondadinesh4@gmail.com");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const onSubmit = (data: ContactFormValues) => {
    setTerminalState("sending");
    setSentData(data);
    setSimulatedTime(new Date().toISOString());

    // Simulate backend router delay
    setTimeout(() => {
      setTerminalState("success");
    }, 2200);
  };

  const handleResetTerminal = () => {
    setTerminalState("idle");
    setSentData(null);
    reset();
  };

  return (
    <section id="contact" className="w-full scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left Side: Direct Contact Details (2 columns wide) */}
        <div className="lg:col-span-2 space-y-6">
          <HUDPanel title="COMMS REGISTRY" subtitle="DIRECT LINK CHANNELS" status="ONLINE" telemetryCode="COMMS-PORT-9">
            <div className="space-y-6 font-mono text-xs select-none">
              <p className="leading-relaxed text-[rgb(var(--hud-color-primary))] text-opacity-70 border-b border-[rgb(var(--hud-color-primary))] border-opacity-15 pb-4">
                SECURE HANDSHAKE LINK AVAILABLE. CHOOSE DIRECT LINK REGISTRY OR DISPATCH AN ENCRYPTED POST PACKET VIA THE AP-TERMINAL.
              </p>

              {/* Direct email registry widget */}
              <div className="border border-[rgb(var(--hud-color-primary))] border-opacity-15 bg-[rgba(var(--hud-color-primary),0.02)] p-4 rounded-sm space-y-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest">
                    PRIMARY_ROUTING_EMAIL
                  </span>
                  <div className="flex items-center justify-between gap-2 border border-[rgb(var(--hud-color-primary))] border-opacity-20 bg-black p-2 rounded-sm mt-1">
                    <span className="text-white text-opacity-90 overflow-hidden text-ellipsis whitespace-nowrap">
                      penugondadinesh4@gmail.com
                    </span>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1 border border-[rgb(var(--hud-color-primary))] border-opacity-35 hover:border-opacity-80 hover:bg-[rgba(var(--hud-color-primary),0.1)] text-[rgb(var(--hud-color-primary))] rounded-sm cursor-pointer shrink-0 transition-all"
                      title="Copy email to clipboard"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  {isCopied && (
                    <span className="text-[7.5px] text-green-400 font-bold tracking-widest mt-1">
                      [ ✓ SYSTEM: EMAIL_COPIED_TO_CLIPBOARD ]
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 pt-2 border-t border-[rgb(var(--hud-color-primary))] border-opacity-10">
                  <span className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest">
                    MOBILE_HANDSHAKE_TELEMETRY
                  </span>
                  <span className="text-white font-bold leading-none mt-1">+91 9494136336</span>
                </div>

                <div className="flex flex-col gap-1.5 pt-2 border-t border-[rgb(var(--hud-color-primary))] border-opacity-10">
                  <span className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest">
                    LOC_COORDINATES
                  </span>
                  <span className="text-white font-bold leading-none mt-1">HYDERABAD, TELANGANA, INDIA</span>
                </div>
              </div>
            </div>
          </HUDPanel>
        </div>

        {/* Right Side: Command Prompt / API Contact Form (3 columns wide) */}
        <div className="lg:col-span-3 space-y-6">
          <HUDPanel title="API TERMINAL" subtitle="POST REQUEST PORTAL" status={terminalState === "success" ? "STABLE" : terminalState === "sending" ? "STANDBY" : "ONLINE"} telemetryCode="API-POST-99">
            
            {/* Terminal display logic */}
            {terminalState === "idle" && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-mono select-none">
                
                {/* Simulated command line input name */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest flex items-center gap-1.5">
                    <span>NAME_PARAMETER:</span>
                    {errors.name && (
                      <span className="text-red-500 font-bold text-[8px] animate-pulse">
                        ({errors.name.message})
                      </span>
                    )}
                  </label>
                  <div className="flex items-center bg-black border border-[rgb(var(--hud-color-primary))] border-opacity-25 rounded-sm p-2 text-xs focus-within:border-opacity-80 transition-colors">
                    <span className="text-[rgb(var(--hud-color-primary))] text-opacity-40 mr-2 shrink-0">&gt; name_id:</span>
                    <input
                      type="text"
                      placeholder="e.g. Tony Stark"
                      {...register("name")}
                      className="bg-transparent border-none outline-none text-white text-opacity-95 w-full font-mono placeholder-[rgba(var(--hud-color-primary),0.2)]"
                    />
                  </div>
                </div>

                {/* Simulated command line input email */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest flex items-center gap-1.5">
                    <span>EMAIL_PARAMETER:</span>
                    {errors.email && (
                      <span className="text-red-500 font-bold text-[8px] animate-pulse">
                        ({errors.email.message})
                      </span>
                    )}
                  </label>
                  <div className="flex items-center bg-black border border-[rgb(var(--hud-color-primary))] border-opacity-25 rounded-sm p-2 text-xs focus-within:border-opacity-80 transition-colors">
                    <span className="text-[rgb(var(--hud-color-primary))] text-opacity-40 mr-2 shrink-0">&gt; email_dns:</span>
                    <input
                      type="email"
                      placeholder="e.g. tony@stark.com"
                      {...register("email")}
                      className="bg-transparent border-none outline-none text-white text-opacity-95 w-full font-mono placeholder-[rgba(var(--hud-color-primary),0.2)]"
                    />
                  </div>
                </div>

                {/* Simulated command line input message */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-50 uppercase tracking-widest flex items-center gap-1.5">
                    <span>MESSAGE_BODY:</span>
                    {errors.message && (
                      <span className="text-red-500 font-bold text-[8px] animate-pulse">
                        ({errors.message.message})
                      </span>
                    )}
                  </label>
                  <div className="flex items-start bg-black border border-[rgb(var(--hud-color-primary))] border-opacity-25 rounded-sm p-2 text-xs focus-within:border-opacity-80 transition-colors">
                    <span className="text-[rgb(var(--hud-color-primary))] text-opacity-40 mr-2 shrink-0 mt-0.5">&gt; msg_payload:</span>
                    <textarea
                      placeholder="Enter details of system requirements, project offers, or message payload..."
                      rows={5}
                      {...register("message")}
                      className="bg-transparent border-none outline-none text-white text-opacity-95 w-full font-mono resize-none placeholder-[rgba(var(--hud-color-primary),0.2)]"
                    />
                  </div>
                </div>

                {/* Submission button */}
                <div className="flex justify-end pt-3">
                  <button
                    type="submit"
                    className="px-5 py-2 border border-[rgb(var(--hud-color-primary))] bg-[rgba(var(--hud-color-primary),0.06)] hover:bg-[rgba(var(--hud-color-primary),0.18)] hover:text-white font-hud tracking-widest text-xs uppercase cursor-pointer flex items-center gap-2 rounded-sm transition-all duration-300"
                    style={{
                      boxShadow: "0 0 10px rgba(var(--hud-color-primary), 0.15)",
                    }}
                  >
                    <span>POST /api/v1/message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            {/* Terminal State: Sending Packet Stream */}
            {terminalState === "sending" && (
              <div className="h-80 flex flex-col items-center justify-center space-y-4 font-mono">
                <Terminal className="w-8 h-8 text-[rgb(var(--hud-color-primary))] animate-pulse" />
                <div className="text-center space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[rgb(var(--hud-color-primary))]">
                    TRANSMITTING DATA PACKETS
                  </h4>
                  <p className="text-[9px] text-[rgb(var(--hud-color-primary))] text-opacity-40 uppercase tracking-widest">
                    POST https://api.dinesh.net/v1/messages HTTP/1.1
                  </p>
                </div>
                <div className="w-2/3 bg-[rgba(var(--hud-color-primary),0.15)] h-1 relative overflow-hidden rounded-full mt-2">
                  <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-[rgb(var(--hud-color-primary))] animate-[scanline_1.5s_linear_infinite]" />
                </div>
                <div className="text-[8px] text-[rgb(var(--hud-color-primary))] text-opacity-50 text-center select-none pt-2 max-w-[80%] leading-relaxed uppercase">
                  Sending payload segment... Auth key: validated. TLS connection verified. Dispatching logs.
                </div>
              </div>
            )}

            {/* Terminal State: Success Response Schema */}
            {terminalState === "success" && (
              <div className="font-mono text-[10px] md:text-xs select-text space-y-4 p-2">
                <div className="flex items-center gap-2 border-b border-[rgb(var(--hud-color-primary))] border-opacity-15 pb-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                  <span className="text-green-400 font-bold uppercase tracking-wider">
                    HTTP/1.1 200 OK
                  </span>
                  <span className="text-[rgb(var(--hud-color-primary))] text-opacity-40 ml-auto select-none">
                    CONNECTION: CLOSED
                  </span>
                </div>

                {/* Raw API Response JSON display */}
                <div className="bg-black border border-[rgb(var(--hud-color-primary))] border-opacity-15 p-4 rounded-sm overflow-x-auto leading-relaxed max-w-full">
                  <pre className="text-[rgb(var(--hud-color-primary))] text-opacity-95 whitespace-pre">
{`{
  "status": "success",
  "data": {
    "payload_id": "msg_${Math.random().toString(36).substring(2, 10)}",
    "timestamp": "${simulatedTime}",
    "sender_name": "${sentData?.name}",
    "sender_email": "${sentData?.email}"
  },
  "response": {
    "code": 200,
    "detail": "RESTful transmission finalized. Audit log committed successfully. Thank you for connecting with Penugonda Dinesh Raj Varma."
  }
}`}
                  </pre>
                </div>

                <div className="flex justify-end pt-2 select-none">
                  <button
                    onClick={handleResetTerminal}
                    className="px-4 py-1.5 border border-[rgb(var(--hud-color-primary))] border-opacity-35 hover:border-opacity-70 bg-[rgba(var(--hud-color-primary),0.02)] hover:bg-[rgba(var(--hud-color-primary),0.08)] uppercase tracking-wider text-[9px] cursor-pointer rounded-sm transition-all"
                  >
                    RESET_AP_TERMINAL
                  </button>
                </div>
              </div>
            )}

          </HUDPanel>
        </div>

      </div>
    </section>
  );
}

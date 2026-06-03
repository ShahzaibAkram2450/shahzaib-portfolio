/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Copy, Check, Mail, Phone, MapPin, ExternalLink, Github, Linkedin } from "lucide-react";
import { BIO } from "../data";

export default function ContactCard() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div id="contact-credentials-block" className="space-y-4">
      {/* Copyable Email */}
      <div className="group relative flex items-center justify-between p-2.5 border border-zinc-200/60 dark:border-zinc-800/60 hover:border-zinc-400 dark:hover:border-zinc-600 bg-white dark:bg-zinc-900/30 rounded-lg transition-all duration-200">
        <div className="flex items-center gap-2.5 text-xs min-w-0 flex-1">
          <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
          <span className="font-mono text-zinc-800 dark:text-zinc-300 break-all text-[10.5px] leading-tight select-all">{BIO.contact.email}</span>
        </div>
        <button
          id="copy-email-btn"
          onClick={() => copyToClipboard(BIO.contact.email, "email")}
          className="ml-2 p-1.5 rounded bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 transition-all duration-150 shrink-0"
          title="Copy Email Address"
        >
          {copiedField === "email" ? (
            <Check className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
        {copiedField === "email" && (
          <span className="absolute -top-3 right-2 bg-emerald-500 text-white text-[9px] font-mono font-medium px-1.5 py-0.5 rounded shadow">
            Copied!
          </span>
        )}
      </div>

      {/* Copyable Phone */}
      <div className="group relative flex items-center justify-between p-2.5 border border-zinc-200/60 dark:border-zinc-800/60 hover:border-zinc-400 dark:hover:border-zinc-600 bg-white dark:bg-zinc-900/30 rounded-lg transition-all duration-200">
        <div className="flex items-center gap-2.5 text-xs min-w-0 flex-1">
          <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
          <span className="font-mono text-zinc-800 dark:text-zinc-300 break-all text-[10.5px] leading-tight select-all">{BIO.contact.phone}</span>
        </div>
        <button
          id="copy-phone-btn"
          onClick={() => copyToClipboard(BIO.contact.phone, "phone")}
          className="ml-2 p-1.5 rounded bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 transition-all duration-150 shrink-0"
          title="Copy Phone Number"
        >
          {copiedField === "phone" ? (
            <Check className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
        {copiedField === "phone" && (
          <span className="absolute -top-3 right-2 bg-emerald-500 text-white text-[9px] font-mono font-medium px-1.5 py-0.5 rounded shadow">
            Copied!
          </span>
        )}
      </div>

      {/* Social and Profile links */}
      <div className="grid grid-cols-2 gap-2 mt-4 pt-2">
        <a
          id="linkedin-profile-link"
          href={BIO.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-mono text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900/50 transition-all duration-150"
        >
          <Linkedin className="w-3.5 h-3.5 text-blue-500" />
          <span>LinkedIn</span>
          <ExternalLink className="w-3 h-3 text-zinc-450 shrink-0" />
        </a>

        <a
          id="github-profile-link"
          href={BIO.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-mono text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900/50 transition-all duration-150"
        >
          <Github className="w-3.5 h-3.5 text-zinc-800 dark:text-zinc-200" />
          <span>GitHub</span>
          <ExternalLink className="w-3 h-3 text-zinc-450 shrink-0" />
        </a>
      </div>
    </div>
  );
}

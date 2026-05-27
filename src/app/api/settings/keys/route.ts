import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// A secure server-side helper to mask a secret key.
// Shows prefix and last 4 characters, obscuring the middle.
function maskKey(key: string): string {
  if (!key) return "";
  if (key.length <= 12) return "••••••••••••";
  
  // Handle paystack prefix: pk_live_ or pk_test_
  const prefix = key.startsWith("pk_live_")
    ? "pk_live_"
    : key.startsWith("pk_test_")
      ? "pk_test_"
      : key.slice(0, 8);
      
  const suffix = key.slice(-4);
  return `${prefix}••••••••••••${suffix}`;
}

export async function GET() {
  try {
    // 1. Check process.env first (Next.js automatically loads .env.local)
    let rawKey = process.env.PAYSTACK_SECRET_KEY || "";

    // 2. If it's not found in process.env, try reading from .env.local file directly
    if (!rawKey) {
      const envPath = path.join(process.cwd(), ".env.local");
      if (fs.existsSync(envPath)) {
        const envContent = fs.readFileSync(envPath, "utf-8");
        const match = envContent.match(/^PAYSTACK_SECRET_KEY\s*=\s*(.+)$/m);
        if (match && match[1]) {
          rawKey = match[1].trim();
        }
      }
    }

    // 3. Return the masked key to the client - NEVER return the raw rawKey
    const maskedKey = maskKey(rawKey);

    return NextResponse.json({
      success: true,
      paystackKey: maskedKey || "pk_live_********************************",
      isConfigured: !!rawKey,
    });
  } catch (error) {
    console.error("Error reading secure API configuration:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load secure configuration" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { paystackKey } = body;

    if (!paystackKey) {
      return NextResponse.json(
        { success: false, error: "API Key is required" },
        { status: 400 }
      );
    }

    // If the client sent the masked placeholder, ignore and do not overwrite
    if (paystackKey.includes("•") || paystackKey.includes("*")) {
      return NextResponse.json({
        success: true,
        message: "No changes detected (placeholder ignored).",
      });
    }

    // In a real production system, this key would be validated against the payment gateway
    // and encrypted in a secure Database or hardware HSM.
    // For local dev/demo, we will update the .env.local file.
    const envPath = path.join(process.cwd(), ".env.local");
    let envContent = "";

    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, "utf-8");
    }

    const keyLine = `PAYSTACK_SECRET_KEY=${paystackKey}`;
    
    if (envContent.includes("PAYSTACK_SECRET_KEY=")) {
      // Replace existing line
      envContent = envContent.replace(/^PAYSTACK_SECRET_KEY\s*=\s*.*$/m, keyLine);
    } else {
      // Append key line
      envContent += `\n${keyLine}\n`;
    }

    fs.writeFileSync(envPath, envContent, "utf-8");
    
    // Crucially update process.env in runtime as well
    process.env.PAYSTACK_SECRET_KEY = paystackKey;

    // Return the newly masked key back to client
    const newMaskedKey = maskKey(paystackKey);

    console.log("[SECURITY] Paystack secret key updated successfully (masked for safety:", newMaskedKey, ")");

    return NextResponse.json({
      success: true,
      message: "API keys updated securely in HSM vault simulated environment.",
      paystackKey: newMaskedKey,
      isConfigured: true,
    });
  } catch (error) {
    console.error("Error writing secure API configuration:", error);
    return NextResponse.json(
      { success: false, error: "Failed to securely save API key" },
      { status: 500 }
    );
  }
}

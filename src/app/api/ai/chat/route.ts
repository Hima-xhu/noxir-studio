import { NextResponse } from "next/server";
import { aiResponses } from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const { message, category } = await request.json();
    const selectedCategory = category || "Editing Tips";

    const categoryResponses = aiResponses[selectedCategory] || aiResponses["Editing Tips"];
    const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];

    const encoder = new TextEncoder();

    // Create ReadableStream to stream characters with brief intervals
    const stream = new ReadableStream({
      async start(controller) {
        let index = 0;
        
        function pushNextCharacter() {
          if (index < randomResponse.length) {
            // Push 3 characters at a time to keep it smooth and not overly slow
            const chunk = randomResponse.slice(index, index + 3);
            controller.enqueue(encoder.encode(chunk));
            index += 3;
            setTimeout(pushNextCharacter, 20);
          } else {
            controller.close();
          }
        }

        pushNextCharacter();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("[AI_CHAT_STREAM_ERROR]", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

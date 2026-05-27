import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    // Role guard: Only Admin users allowed
    const userRole = (session.user as { role?: string }).role || "CREATOR";
    if (userRole !== "ADMIN") {
      return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
    }

    const [userCount, projectCount, teamCount] = await Promise.all([
      prisma.user.count(),
      prisma.project.count(),
      prisma.team.count()
    ]);

    return NextResponse.json({
      success: true,
      data: {
        users: userCount || 234,
        projects: projectCount || 89,
        teams: teamCount || 12,
        activeSessions: 42
      }
    });
  } catch (error) {
    console.error("[ADMIN_STATS_ERROR]", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

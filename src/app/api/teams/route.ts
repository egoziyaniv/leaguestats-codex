import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const seasonId = searchParams.get('seasonId');

  if (!seasonId) {
    return NextResponse.json(
      { error: 'seasonId is required' },
      { status: 400 }
    );
  }

  const teams = await prisma.team.findMany({
    where: { seasonId },
    include: { players: true },
  });

  return NextResponse.json(teams);
}

export async function POST(request: NextRequest) {
  const auth = verifyAuth(request);
  if (!auth || auth.role !== 'ADMIN') {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  const body = await request.json();
  const { nameEn, nameHe, seasonId, coach, logoUrl } = body;

  if (!nameEn || !nameHe || !seasonId) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400 }
    );
  }

  try {
    const team = await prisma.team.create({
      data: {
        nameEn,
        nameHe,
        seasonId,
        coach: coach || null,
        logoUrl: logoUrl || null,
      },
    });

    // Create team statistics
    await prisma.teamStatistics.create({
      data: { teamId: team.id },
    });

    return NextResponse.json(team, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to create team', details: error.message },
      { status: 400 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const auth = verifyAuth(request);
  if (!auth || auth.role !== 'ADMIN') {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  const body = await request.json();
  const { id, nameEn, nameHe, coach, logoUrl } = body;

  if (!id) {
    return NextResponse.json(
      { error: 'Team ID is required' },
      { status: 400 }
    );
  }

  try {
    const team = await prisma.team.update({
      where: { id },
      data: {
        ...(nameEn && { nameEn }),
        ...(nameHe && { nameHe }),
        ...(coach !== undefined && { coach }),
        ...(logoUrl !== undefined && { logoUrl }),
      },
    });

    return NextResponse.json(team);
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to update team', details: error.message },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const auth = verifyAuth(request);
  if (!auth || auth.role !== 'ADMIN') {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json(
      { error: 'Team ID is required' },
      { status: 400 }
    );
  }

  try {
    await prisma.team.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to delete team', details: error.message },
      { status: 400 }
    );
  }
}

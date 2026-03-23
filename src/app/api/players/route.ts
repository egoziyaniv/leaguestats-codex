import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const teamId = searchParams.get('teamId');

  if (!teamId) {
    return NextResponse.json(
      { error: 'teamId is required' },
      { status: 400 }
    );
  }

  const players = await prisma.player.findMany({
    where: { teamId },
    include: { playerStats: true },
  });

  return NextResponse.json(players);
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
  const { nameEn, nameHe, jerseyNumber, teamId, position, photoUrl } = body;

  if (!nameEn || !nameHe || !jerseyNumber || !teamId) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400 }
    );
  }

  try {
    const player = await prisma.player.create({
      data: {
        nameEn,
        nameHe,
        jerseyNumber: parseInt(jerseyNumber),
        teamId,
        position: position || null,
        photoUrl: photoUrl || null,
      },
    });

    // Create player statistics
    await prisma.playerStatistics.create({
      data: { playerId: player.id },
    });

    return NextResponse.json(player, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to create player', details: error.message },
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
  const { id, nameEn, nameHe, jerseyNumber, position, photoUrl } = body;

  if (!id) {
    return NextResponse.json(
      { error: 'Player ID is required' },
      { status: 400 }
    );
  }

  try {
    const player = await prisma.player.update({
      where: { id },
      data: {
        ...(nameEn && { nameEn }),
        ...(nameHe && { nameHe }),
        ...(jerseyNumber && { jerseyNumber: parseInt(jerseyNumber) }),
        ...(position !== undefined && { position }),
        ...(photoUrl !== undefined && { photoUrl }),
      },
    });

    return NextResponse.json(player);
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to update player', details: error.message },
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
      { error: 'Player ID is required' },
      { status: 400 }
    );
  }

  try {
    await prisma.player.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to delete player', details: error.message },
      { status: 400 }
    );
  }
}

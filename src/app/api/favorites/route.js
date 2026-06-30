import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function POST(request) {
  try {
    const tokenCookie = request.cookies.get('token');
    const token = tokenCookie?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify JWT
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'staynest-dev-secret-key-998877');
    } catch (err) {
      return NextResponse.json({ error: 'Unauthorized: Invalid token' }, { status: 401 });
    }

    const { propertyId } = await request.json();
    const numericId = Number(propertyId);

    if (isNaN(numericId)) {
      return NextResponse.json({ error: 'Invalid property ID' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || 'staynest');
    const users = db.collection('users');

    const user = await users.findOne({ _id: new ObjectId(decoded.userId) });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const favorites = user.favorites || [];
    const isFavorite = favorites.includes(numericId);

    // Toggle the favorite using $pull or $addToSet
    const update = isFavorite
      ? { $pull: { favorites: numericId } }
      : { $addToSet: { favorites: numericId } };

    await users.updateOne({ _id: new ObjectId(decoded.userId) }, update);

    // Get the updated list of favorites
    const updatedUser = await users.findOne({ _id: new ObjectId(decoded.userId) });

    return NextResponse.json({
      message: isFavorite ? 'Removed from favorites' : 'Added to favorites',
      favorites: updatedUser.favorites || [],
    });

  } catch (error) {
    console.error('Favorites toggle error:', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}

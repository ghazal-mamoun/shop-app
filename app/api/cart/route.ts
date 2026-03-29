import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId, productName } = body;

    return NextResponse.json({
      message: `"${productName}" successfully added to cart via INTERNAL API!`,
      status: 'success',
      receivedId: productId
    }, { status: 200 });

  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ 
      message: 'Failed to process request', 
      status: 'error' 
    }, { status: 400 });
  }
}
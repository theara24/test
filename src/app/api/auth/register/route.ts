import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = 'https://api.docuhub.me';

interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  userName: string;
  fullName: string;
  userType?: 'student' | 'mentor' | 'user';
}

export async function POST(request: NextRequest) {
  try {
    const body: RegisterRequest = await request.json();
    
    // Validate required fields
    const { email, password, firstName, lastName, userName, fullName } = body;
    
    if (!email || !password || !firstName || !lastName || !userName || !fullName) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Password validation
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
        { status: 400 }
      );
    }

    console.log('🚀 Attempting user registration:', { email, userName, fullName });

    // Add timeout for external API call
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          firstName,
          lastName,
          userName,
          fullName,
          userType: body.userType || 'student'
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ Registration API error:', response.status, errorData);
        
        return NextResponse.json(
          { 
            error: errorData.message || 'Registration failed',
            details: errorData.details || `HTTP ${response.status}`
          },
          { status: response.status }
        );
      }

      const data = await response.json();
      console.log('✅ Registration successful for:', email);

      return NextResponse.json({
        success: true,
        message: 'Registration successful',
        user: data.user,
        token: data.token
      }, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });

    } catch (fetchError: unknown) {
      clearTimeout(timeoutId);
      
      const error = fetchError as Error & { name?: string; code?: string };
      
      if (error.name === 'AbortError') {
        console.error('❌ Registration request timeout');
        return NextResponse.json(
          { error: 'Registration request timed out. Please try again.' },
          { status: 408 }
        );
      } else if (error.code === 'ENOTFOUND') {
        console.error('❌ DNS resolution failed for registration API');
        return NextResponse.json(
          { error: 'Registration service temporarily unavailable. Please try again later.' },
          { status: 503 }
        );
      } else {
        console.error('❌ Registration network error:', error.message);
        return NextResponse.json(
          { error: 'Network error during registration. Please check your connection and try again.' },
          { status: 503 }
        );
      }
    }

  } catch (error) {
    console.error('❌ Registration API route error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error during registration',
        details: (error as Error).message 
      },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

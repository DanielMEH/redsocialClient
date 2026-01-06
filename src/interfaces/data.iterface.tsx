export interface RegisterRequest {
    email: string;
    password: string;
    confirm_password: string;
    display_name: string;
    first_name: string;
    last_name: string;
    birth_date: string;
}


export interface LoginRequest {
    email: string;
    password: string;

}
export interface UserProfile {
    email: string;
    alias: string;
    birth_date: string;
}

export interface ProfileResponse {
    success: boolean;
    data: {
        details: UserProfile;
    };
}

export interface Post {
    post_id: string;
    message: string;
    likes_count: number;
    created_at: string;
    author: {
        alias: string;
        email: string;
        user_id: string;
    };
}

export interface PublicationsResponse {
    success: boolean;
    data: {
        details: {
            data: Post[];
        };
    };
    status: number;
}


export interface AuthResponse {
    success: boolean;
    data: {
        message: string;
        details: {
            account_token: string;
            account_session_id: string;
        };
    };
    message: string;
    status: number;
}

export interface AccountContextType {
    registerData: RegisterRequest | null;
    loginData: LoginRequest | null;
    responseAuth: AuthResponse['data']['details'] | null;
    posts: Post[];
    setRegisterData: (data: RegisterRequest) => void;
    setLoginData: (data: LoginRequest) => void;
    handleLogin: (data: LoginRequest) => Promise<AuthResponse | undefined>;
    getPosts: () => Promise<void>;
    getProfile: () => Promise<void>;
    profile: UserProfile | null,
    handleCreatePost: (message: string) => Promise<void>;
    handleLike: (postId: string, userId: string) => Promise<void>;
    handleRegister: (data: RegisterRequest) => Promise<void>;
    loading: boolean;
}
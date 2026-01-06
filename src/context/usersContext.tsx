import { createContext, useState, useContext, type ReactNode } from 'react';
import type { AccountContextType, RegisterRequest, AuthResponse, LoginRequest, Post, PublicationsResponse, UserProfile, ProfileResponse } from '../interfaces/data.iterface';
import { URL_SERVER_PUBLICATIONS, URL_SERVER_USERS } from '../constants/constants';



export const contextAccount = createContext<AccountContextType | null>(null);

export default function AccountProvider({ children }: { children: ReactNode }) {
    const [registerData, setRegisterData] = useState<RegisterRequest | null>(null);
    const [loginData, setLoginData] = useState<LoginRequest | null>(null);
    const [responseAuth, setResponseAuth] = useState<AccountContextType['responseAuth']>(null);
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState<Post[]>([]);
    const [profile, setProfile] = useState<UserProfile | null>(null);

    const handleRegister = async (data: RegisterRequest) => {
        setLoading(true);
        try {
            const response = await fetch(`${URL_SERVER_USERS}/api/v1/system/add_new_account`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            const result: AuthResponse = await response.json();

            if (result.success) {
                setResponseAuth(result.data.details);
                localStorage.setItem('token', result.data.details.account_token);

            }
        } catch (error) {
            console.error("Error en el registro:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (data: LoginRequest): Promise<AuthResponse | undefined> => {
        setLoading(true);

        try {
            const response = await fetch(`${URL_SERVER_USERS}/api/v1/system/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const result: AuthResponse = await response.json();
            if (result.success) {
                setResponseAuth(result.data.details);
                localStorage.setItem('token', result.data.details.account_token);

            }
            return result

        } catch (error) {
            console.error("Error en el login:", error);

        } finally {
            setLoading(false)
        }
    }

    const getPosts = async () => {
        const token = localStorage.getItem('token');

        if (!token) {
            window.location.href = "/"
            console.error("No hay credenciales");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`${URL_SERVER_PUBLICATIONS}/api/v1/publications/all_publications`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });
            const result: PublicationsResponse = await response.json();

            if (result.success) {
                setPosts(result.data.details.data);
            }
        } catch (error) {
            console.error("Error cargando publicaciones:", error);
        } finally {

            setLoading(false);
        }
    };

    const handleLike = async (postId: string, userId: string) => {
        const token = localStorage.getItem('token');

        try {
            const response = await fetch(`${URL_SERVER_PUBLICATIONS}/api/v1/publications/add_like_publication`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    user_id: userId,
                    post_id: postId
                })
            });

            const result = await response.json();

            if (result.success) {
                setPosts(prevPosts =>
                    prevPosts.map(post =>
                        post.post_id === postId
                            ? { ...post, likes_count: post.likes_count + 1 }
                            : post
                    )
                );
            }
        } catch (error) {
            console.error("Error al dar like:", error);
        }
    };


    const handleCreatePost = async (message: string) => {
        const token = localStorage.getItem('token');
        if (!token || !message.trim()) return;

        setLoading(true);
        try {
            const response = await fetch(`${URL_SERVER_PUBLICATIONS}/api/v1/publications/add_new_publication`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ message })
            });

            const result = await response.json();

            if (result.success) {
                await getPosts();
            }
            return result;
        } catch (error) {
            console.error("Error al crear publicación:", error);
        } finally {
            setLoading(false);
        }
    };

    const getProfile = async () => {
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch(`${URL_SERVER_USERS}/api/v1/system/profile`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            const result: ProfileResponse = await response.json();
            if (result.success) {
                setProfile(result.data.details);
            }
        } catch (error) {
            console.error("Error al obtener perfil:", error);
        }
    };
    return (
        <contextAccount.Provider value={{
            handleRegister,
            registerData,
            setRegisterData,
            handleLogin,
            loginData,
            setLoginData,
            responseAuth,
            getPosts,
            posts,
            handleLike,
            getProfile,
            handleCreatePost,
            profile,
            loading
        }}>
            {children}
        </contextAccount.Provider>
    );
}

export const useAccount = () => {
    const context = useContext(contextAccount);
    if (!context) throw new Error("useAccount debe usarse dentro de AccountProvider");
    return context;
};
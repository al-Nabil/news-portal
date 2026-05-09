const Login = () => {
    return (
        <div className="max-w-md mx-auto py-20">
            <h1 className="text-3xl font-bold mb-5">Login</h1>

            <form className="flex flex-col gap-4">
                <input 
                   type="email"
                   placeholder="Email"
                   className="border p-3" 
                />

                <input 
                   type="password"
                   placeholder="Password"
                   className="border p-3" 
                />

                <button className="bg-black text-white p-3">
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;
const Register = () => {
    return (
        <div className="max-w-md mx-auto py-20">
            <h1 className="text-3xl font-bold mb-5">Register</h1>

            <form className="flex flex-col gap-4">
                <input 
                   type="text"
                   placeholder="Name"
                   className="border p-3" 
                />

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
                    Register
                </button>
            </form>
        </div>
    );
};

export default Register;
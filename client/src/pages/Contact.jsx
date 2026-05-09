const Contact = () => {
    return (
        <div className="max-w-7xl mx-auto py-10">
            <h1 className="text-4xl font-bold mb-5">Contact Us</h1>

            <form className="flex flex-col gap-4 max-w-xl">
                <input 
                   type="text"
                   placeholder="Your Name"
                   className="border p-3"
                />

                <input 
                   type="email"
                   placeholder="Your Email"
                   className="border p-3"
                />

                <textarea 
                    placeholder="Message"
                    rows="5"
                    className="border p-3"
                ></textarea>

                <button className="bg-black text-white p-3">
                    Send Message
                </button>
            </form>
        </div>
    );
};

export default Contact;
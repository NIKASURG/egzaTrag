import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Chat() {
    return <h1>Home Page</h1>;
}

export  function Login() {
    function handleSubmit(e) {
        // Prevent the browser from reloading the page
        e.preventDefault();

        // Read the form data
        const form = e.target;
        const formData = new FormData(form);
        console.log(formData);
        // You can pass formData as a fetch body directly:
        fetch('http://localhost:9000/api/login', { method: form.method, body: formData });

        // Or you can work with it as a plain object:
        const formJson = Object.fromEntries(formData.entries());
        console.log(formJson);
    }

    return <form method="post" onSubmit={handleSubmit}>
            <label>
             <input name="username" defaultValue="Some initial value" />


           <input name="password" defaultValue="Some initial value" />
        </label>
        <button type="reset">Reset form</button>
        <button type="submit">Submit form</button>
        </form>

}

function Register() {
    return <div>
        <input type="text" placeholder="username" />
        <input type="text" placeholder="password" />
        <button>Register</button>
    </div>;
}
function Faq() {
    return <div>
<h1>Faq Page</h1>
        <p>ar šis page turi backend?</p>
        <h3>taip</h3>
        <p>ar jis veikia?</p>
        <h3>taip, tipo</h3>
        <p>ar jis prijungtas?</p>
        <h3> ): ne </h3>
    </div>;
}

function App() {
    return (
        <BrowserRouter>
            {/* Navigation */}
            <nav>
                <Link to="/">Login</Link> |{" "}
                <Link to="/Register">Register</Link> |{" "}
                <Link to="/faq">faq</Link> |{" "}

            </nav>

            {/* Routes */}
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/Register" element={<Register />} />
                <Route path="/Chat" element={<Chat/>} />
                <Route path="/faq" element={<Faq/>} />


            </Routes>
        </BrowserRouter>
    );
}
export default App;

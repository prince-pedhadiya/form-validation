import React, { useState } from "react";

export default function Form() {
    const [form, setForm] = useState({
        name: "",
        lastname: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: "",
        address: "",
        age: "",
        gender: "",
        hobbies: [],
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleHobbyChange = (e) => {
        const value = e.target.value;
        let updatedHobbies = [...form.hobbies];

        if (updatedHobbies.includes(value)) {
            updatedHobbies = updatedHobbies.filter((h) => h !== value);
        } else {
            updatedHobbies.push(value);
        }

        setForm({ ...form, hobbies: updatedHobbies });
    };

    const validate = () => {
        let newErrors = {};

        if (!form.name.trim()) newErrors.name = "Name is required";
        if (!form.email.includes("@")) newErrors.email = "Invalid email";
        if (form.mobile.length !== 10) newErrors.mobile = "Mobile must be 10 digits";

        if (!form.age) newErrors.age = "Age is required";
        else if (form.age < 1 || form.age > 120)
            newErrors.age = "Enter valid age";

        if (!form.gender) newErrors.gender = "Select gender";

        if (form.hobbies.length === 0)
            newErrors.hobbies = "Select at least 1 hobby";

        if (!form.password) newErrors.password = "Password is required";
        else if (form.password.length < 6)
            newErrors.password = "Password must be 6 characters";

        if (form.password !== form.confirmPassword)
            newErrors.confirmPassword = "Passwords do not match";

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = validate();
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            alert("Form Submitted Successfully!");

            setForm({
                name: "",
                lastname: "",
                email: "",
                mobile: "",
                password: "",
                confirmPassword: "",
                address: "",
                age: "",
                gender: "",
                hobbies: [],
            });
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 p-5">
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-lg border border-gray-200"
            >
                <h1 className="text-2xl font-bold mb-6 text-center">Registration Form</h1>

                <div className="mb-4">
                    <label className="font-semibold">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                </div>

                <div className="mb-4">
                    <label className="font-semibold">Last Name</label>
                    <input
                        type="text"
                        name="lastname"
                        value={form.lastname}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="font-semibold">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                </div>

                <div className="mb-4">
                    <label className="font-semibold">Mobile</label>
                    <input
                        type="number"
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.mobile && <p className="text-red-500 text-sm">{errors.mobile}</p>}
                </div>

                <div className="mb-4">
                    <label className="font-semibold">Age</label>
                    <input
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
                </div>

                <div className="mb-4">
                    <label className="font-semibold">Gender</label>
                    <div className="flex gap-4 mt-1">
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={form.gender === "Male"}
                                onChange={handleChange}
                            />{" "}
                            Male
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={form.gender === "Female"}
                                onChange={handleChange}
                            />{" "}
                            Female
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Other"
                                checked={form.gender === "Other"}
                                onChange={handleChange}
                            />{" "}
                            Other
                        </label>
                    </div>
                    {errors.gender && (
                        <p className="text-red-500 text-sm">{errors.gender}</p>
                    )}
                </div>

                <div className="mb-4">
                    <label className="font-semibold">Hobbies</label>
                    <div className="grid grid-cols-2 gap-2 mt-1">

                        <label>
                            <input
                                type="checkbox"
                                value="Cricket"
                                checked={form.hobbies.includes("Cricket")}
                                onChange={handleHobbyChange}
                            />{" "}
                            Cricket
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                value="Football"
                                checked={form.hobbies.includes("Football")}
                                onChange={handleHobbyChange}
                            />{" "}
                            Football
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                value="Music"
                                checked={form.hobbies.includes("Music")}
                                onChange={handleHobbyChange}
                            />{" "}
                            Music
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                value="Reading"
                                checked={form.hobbies.includes("Reading")}
                                onChange={handleHobbyChange}
                            />{" "}
                            Reading
                        </label>

                    </div>
                    {errors.hobbies && (
                        <p className="text-red-500 text-sm">{errors.hobbies}</p>
                    )}
                </div>

                <div className="mb-4">
                    <label className="font-semibold">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                </div>

                <div className="mb-4">
                    <label className="font-semibold">Confirm Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                    {errors.confirmPassword && (
                        <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label className="font-semibold">Address</label>
                    <textarea
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded-lg text-lg font-semibold hover:bg-blue-700"
                >
                    Submit
                </button>
            </form>
        </div>
    );
}

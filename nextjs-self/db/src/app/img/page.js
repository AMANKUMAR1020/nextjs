"use client"

import { useState } from "react";

export default function Page() {
    const [file, setFile] = useState();

    const onSubmit = async (e) => { // Add the async keyword here
        e.preventDefault();
        console.log(file);

        const data = new FormData();
        data.append('file', file); // Use append instead of set
        try {
            const result = await fetch("/upload", {
                method: "post",
                body: data
            });
            console.log(result);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    return (
        <div>
            <h1>Upload Image</h1>
            <form onSubmit={onSubmit}>
                <input
                    type="file"
                    name="file"
                    onChange={(e) => setFile(e.target.files?.[0])} />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

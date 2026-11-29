<script setup>
import { ref } from 'vue'
import { db } from "../../../config/firebase.js"
import { ref as dbRef, set, get } from "firebase/database";

const isLogin = ref(true) 
const password = ref('')
const confirmPassword = ref('')
const username = ref('')
const idnumber = ref('')
const error = ref('')
const Login = ref(localStorage.getItem("Login") !== "true") 

function toggleForm() {
    isLogin.value = !isLogin.value
    error.value = '' 
}


function handleSubmit() {
    error.value = ''
    if (password.value.length < 6) {
        error.value = 'Password must be at least 6 characters.'
        return
    }
    handleAuth()
}

function handleAuth() {
    if (isLogin.value) {
        userExist()
    } else {
        addUser()
    }
}

const userExist = async () => {
    if (idnumber.value === "") {
        alert("Please enter your id number!")
        return
    }

    try {
        const userRef = dbRef(db, `users/${idnumber.value}/pswd`);
        const user = dbRef(db, `users/${idnumber.value}/`);
        const snapshot = await get(userRef);
        const users = snapshot.val();
        const UserDataSnap = await get(user)
        const userData = UserDataSnap.val();
        if (!snapshot.exists()) {
            alert("User does not exist!")
            return
        } else if (users == password.value) {
            localStorage.setItem("Login", "true")
            Login.value = false;
            console.log(userData);
            localStorage.setItem("userData", JSON.stringify(userData))
            return
        } else {
            alert("Wrong password!")
        }

    } catch (error) {
        console.error("Error checking if user exists:", error);
        alert("An error occurred. Please try again.");
    }
};

// Function to register new user
const addUser = async () => {
    if (!username.value || !idnumber.value) {
        alert("Please fill in both fields.");
        return;
    }

    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match!");
        return;
    }

    try {
        const userRef = dbRef(db, `users/${idnumber.value}`);
        await set(userRef, {
            username: username.value,
            name: username.value,
            idNo: idnumber.value,
            pswd: password.value
        });
        alert("User added successfully!");
        isLogin.value = true;  // Switch back to login after successful registration
    } catch (error) {
        console.error("Error adding user:", error);
    }
};
</script>

<template>
    <section v-if="Login">
        <div class="form-container">
            <h2>{{ isLogin ? 'Login' : 'Register' }}</h2>

            <form @submit.prevent="handleSubmit">
                <input v-model="idnumber" type="text" placeholder="ID Number" required />
                <input v-if="!isLogin" v-model="username" type="text" placeholder="Username" required />
                <input type="password" v-model="password" placeholder="Password" required />
                <input v-if="!isLogin" v-model="confirmPassword" type="password" placeholder="Confirm Password" required />

                <button type="submit">{{ isLogin ? 'Login' : 'Register' }}</button>
            </form>

            <p @click="toggleForm">
                {{ isLogin ? "Don't have an account? Register" : "Already have an account? Login" }}
            </p>

            <p class="error" v-if="error">{{ error }}</p>
        </div>
    </section>
</template>

<style scoped>
section {
    position: fixed;
    width: 100%;
    height: 100dvh;
    top: 0;
    z-index: 10070;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgba(0, 0, 0, 0.548);
    backdrop-filter: blur(5px);
}

.form-container {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;
}

h2 {
    margin-bottom: 1rem;
    text-align: center;
}

form {
    display: flex;
    flex-direction: column;
}

input {
    padding: 0.75rem;
    margin: 0.5rem 0;
    border: 1px solid #ccc;
    border-radius: 5px;
}

button {
    padding: 0.75rem;
    margin-top: 1rem;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: all 150ms;
}

button:hover {
    background-color: #00d6a1;
}

p {
    text-align: center;
    margin-top: 1rem;
    cursor: pointer;
    color: #007bff;
}

p.error {
    color: red;
    margin-top: 0.5rem;
}
</style>

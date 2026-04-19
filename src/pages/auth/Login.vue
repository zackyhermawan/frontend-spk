<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import { useAuthStore } from "../../stores/auth"

const router = useRouter()

const auth = useAuthStore()

const username = ref("")
const password = ref("")

const loading = ref(false)

const submit = async () => {

  loading.value = true

  try {

    await auth.login({

      username: username.value,
      password: password.value

    })

    router.push("/")

  } catch (err) {

    alert("Login gagal")

  } finally {

    loading.value = false

  }

}
</script>

<template>

<div class="min-h-screen flex items-center justify-center bg-gray-100">

<div class="bg-white p-6 rounded-xl shadow w-80">

<h1 class="text-xl font-bold mb-4">
Login
</h1>

<input
v-model="username"
placeholder="Username"
class="border w-full p-2 mb-3 rounded"
/>

<input
type="password"
v-model="password"
placeholder="Password"
class="border w-full p-2 mb-4 rounded"
/>

<button
@click="submit"
class="bg-blue-600 text-white w-full py-2 rounded"
>

{{ loading ? "Loading..." : "Login" }}

</button>

</div>

</div>

</template>
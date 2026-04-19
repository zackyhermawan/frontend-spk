import { useAuthStore } from "../stores/auth"

export const authGuard = (to: any, from: any, next: any) => {
    const auth = useAuthStore()

    if(to.meta.requiresAuth && !auth.isAuthenticated) {
        return next('/login')
    }

    if(to.meta.guest && auth.isAuthenticated) {
        return next('/')
    }

    next()
}
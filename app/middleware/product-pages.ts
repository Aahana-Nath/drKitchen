import { PRODUCT_PAGES_ENABLED } from "~/utils/featureFlags"

export default defineNuxtRouteMiddleware(() => {
  if (!PRODUCT_PAGES_ENABLED) {
    return navigateTo("/our-products", { redirectCode: 302 })
  }
})

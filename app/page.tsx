import { checkAuth } from "@/app/actions/auth"
import { PortfolioContent } from "@/components/portfolio-content"

export default async function Home() {
  const isAuthenticated = await checkAuth()

  return <PortfolioContent initialAuth={isAuthenticated} />
}
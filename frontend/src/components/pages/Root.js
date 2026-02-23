import { Outlet, useNavigation,  } from "react-router-dom"
import MainNavigation from "../MainNavigation"

function RootLayout() {
    const navigation = useNavigation();
return (
    <>
    <MainNavigation />
    {navigation.state === "loading" && (
        <div className="spinner"></div>
    )}
    <main>
    <Outlet />
    </main>
    </>
)
}
export default RootLayout
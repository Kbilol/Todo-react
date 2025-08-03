
import { DataProiver } from "../context/Data-prodiver"
import { Container } from "./container/Container"
import { DarkScreen } from "./darkScreen/DarkScreen"
import { SideBar } from "./sidebar/SideBar"
import { Outlet } from "react-router-dom"
import css from "./layout.module.css" 


export const Layout = () => {
    return(
        <DataProiver>
            <main className={css.layout}>
                <SideBar/>
                <Container>
                    <section>
                    <Outlet/>
                    </section>
                </Container>
            </main>
        </DataProiver>
    )
}
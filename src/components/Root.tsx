import Header from "./Header.tsx";
import Nav from "./Nav.tsx";
import Footer from "./Footer.tsx";
import Home from "./mains/Home.tsx"
import Education from "./mains/Education.tsx"
import Experience from "./mains/Experience.tsx"
import Projects from "./mains/Projects.tsx"
import References from "./mains/References.tsx"
import Skills from "./mains/Skills.tsx"
import styled from "styled-components";

import {Routes, Route} from "react-router";

const Layout = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100vh;

  @media screen and (max-width: 750px){
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
  }
`;

export default function Root(){
    return(
        <>
            <Header/>
            <Layout>
                <Nav/>
                <Routes>
                    <Route path={`/`} element={<Home/>}/>
                    <Route path={`/education`} element={<Education/>}/>
                    <Route path={`/experience`} element={<Experience/>}/>
                    <Route path={`/projects`} element={<Projects/>}/>
                    <Route path={`/references`} element={<References/>}/>
                    <Route path={`/skills`} element={<Skills/>}/>
                </Routes>  
            </Layout>
            <Footer/>
        </>
    )
}
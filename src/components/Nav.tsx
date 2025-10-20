import {Link} from "react-router";
import styled from "styled-components";

const StyledNav = styled.nav`
    background-color: #ffa5ab;
    height: 100%;

    @media screen and (max-width: 750px){
        width:100%;
        padding-bottom: 3%;
    }
`;

const StyledList = styled.li`
    padding-top: 2vh;
    background-color: #da627d;
    margin-left: 0;
    height: 12%;
    margin-bottom: 15%;

    @media screen and (max-width: 750px){
        display: inline;
        padding-left: 0;
        padding: 1% 1%;
        margin-right: 2%;
    }
`;

const StyledLink = styled(Link)`
    text-decoration: none;
    font-size: calc(8px + 2vw);
    color: #f9dbbd;

    @media screen and (max-width: 750px){
        text-decoration: none;
        font-size: calc(4px + 2vw);
        color: #f9dbbd;
    }
`;

const StyledUl = styled.ul`
    list-style-type: none;
    width: 90%;
    height: 90%;
    padding-left: 0;
    margin: auto;
    padding-top: 2vh;

    @media screen and (max-width: 750px){
        list-style-type: none;
        width: 90%;
        height: 90%;
        padding-left: 0;
        margin: auto;
        padding-top: 3%;
    }
`;

const StyledDiv = styled.div`
    width: 30%;

    @media screen and (max-width: 750px){
        width: 100%;
    }
`;

export default function Nav(){
    return(
        <StyledDiv>
           <StyledNav>
                <StyledUl>
                    <StyledList><StyledLink to={`/`}>Home</StyledLink></StyledList>
                    <StyledList><StyledLink to={`/education`}>Education</StyledLink></StyledList>
                    <StyledList><StyledLink to={`/experience`}>Experience</StyledLink></StyledList>
                    <StyledList><StyledLink to={`/projects`}>Projects</StyledLink></StyledList>
                    <StyledList><StyledLink to={`/references`}>References</StyledLink></StyledList>
                    <StyledList><StyledLink to={`/skills`}>Skills</StyledLink></StyledList>
                </StyledUl>
            </StyledNav> 
        </StyledDiv>
        
    )
}
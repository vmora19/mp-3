import styled from "styled-components";
import {Link} from "react-router";

const StyledDiv = styled.div`
    margin: auto;
    padding-top: 5%;
    padding-bottom: 5%;
    display: flex;
    flex-direction: row;
`

const StyledMain = styled.main`
    background-color: #f9dbbd;
    height: 100vh;
    width: 70%;
    font-size: calc(2px + 1vw);

    @media screen and (max-width: 750px){
        width: 100%;
    }
`

const StyledP = styled.p`
    margin: auto;
    width: 60%;
`

const StyledLink = styled(Link)`
    color: black;
`;

const StyledImage = styled.img`
    max-width: 30%;
`;

const StyledDiv2 = styled.div`
    width: 80%;
    margin: auto;
    padding-top: 20%;
`;

const StyledH2 = styled.h2`
    text-align: left;
`;

export default function Home(){
    return(
        <StyledMain>
            <title>Home | Resume</title>
            <StyledDiv2>
                <StyledH2>Home</StyledH2>
                <hr></hr>
                    <StyledDiv>
                        <StyledImage src="./valentina-mora.JPG" alt="Valentina Mora profile picture" />
                        <StyledP>
                            Hello, my name is Valentina Mora. I am currently a senior studying Computer Science. 
                            I have accumulated a couple projects over the years that earned me an internship this past summer.
                            I am now applying to full-time positions post May 2026, when I graduate. Welcome to my website! If you would like to learn more about my accomplishments or skills, 
                            please refer to my <StyledLink to={`/experience`}>professional experience</StyledLink> or 
                            <StyledLink to={`/projects`}> projects</StyledLink>.
                        </StyledP> 
                    </StyledDiv> 
            </StyledDiv2>
            
        </StyledMain>
    )
}
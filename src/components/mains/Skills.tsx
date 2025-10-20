import styled from "styled-components";

const StyledMain = styled.main`
    background-color: #f9dbbd;
    height: 100vh;
    width: 70%;
    font-size: calc(2px + 1vw);

    @media screen and (max-width: 750px){
        width: 100%;
    }
`;

const StyledP = styled.p`
    text-align: left;
`;

const StyledDiv2 = styled.div`
    width: 80%;
    margin: auto;
    padding-top: 20%;
`;

const StyledH2 = styled.h2`
    text-align: left;
`;

export default function Skills(){
    return(
        <StyledMain>
            <title>Skills | Resume</title>
            <StyledDiv2>
                <StyledH2>Skills</StyledH2>    
                <hr></hr>
                <StyledP><em>Computer:</em> Python, Java, Ruby, Docker, Bash, Golang, OCaml, JavaScript, HTML, CSS, C, Assembly Language.</StyledP>
                <StyledP><em>Concepts:</em> Software Engineering, Data Structures, UI/UX, Git, Docker.</StyledP>
                <StyledP><em>Languages:</em> English, Spanish.</StyledP>  
            </StyledDiv2>
        </StyledMain>
    )
}
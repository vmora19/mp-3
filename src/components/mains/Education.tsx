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
    text-align:left;
`;

const StyledDiv = styled.div`
    display: flex;
    justify-content: space-between;
`;

const StyledLeft = styled.span`
    text-align:left;
`;

const StyledRight = styled.span`
    text-align:right;
`;

const StyledUl = styled.ul `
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


export default function Education(){
    return(
        <StyledMain>
            <title>Education | Resume</title>
            <StyledDiv2>
                <StyledH2>Education</StyledH2>
                <hr></hr>

                <StyledP><strong>Boston University |</strong> Boston, MA</StyledP>

                <StyledDiv>
                    <StyledLeft>Bachelor of Computer Science</StyledLeft>
                    <StyledRight>May 2026</StyledRight> 
                </StyledDiv>

                <StyledUl>
                    <li><strong>Relevant Coursework:</strong> Analysis of Algorithms, Software Engineering, Computer Systems.</li>
                    <li><strong>Awards/Honors:</strong> Dean's List (3 semesters), Dean's Circle (2 semesters).</li>
                </StyledUl>
            </StyledDiv2>

        </StyledMain>
    )
}
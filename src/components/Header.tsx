import styled from "styled-components";

const StyledHeader = styled.header`
    background-color: #450920;
    color: #f9dbbd;
    padding-top: 2vh;
    padding-bottom: 2vh;
    height: 15%;
    text-align: left;
    padding-left: 2%;

    @media screen and (max-width: 750px){
        text-align:center;
    }
`;

const StyledH1 = styled.h1`
    font-size: calc(12px + 2vw);

    @media screen and (max-width: 750px){
        font-size: calc(16px + 2vw);
    }
`;

const StyledP = styled.p`
    font-size: calc(3px + 1vw);

    @media screen and (max-width: 750px){
        font-size: calc(7px + 1vw);
    }
`;


export default function Header(){
    return(
        <StyledHeader>
            <StyledH1>Valentina Mora</StyledH1>
            <StyledP>My Online Resume</StyledP>
        </StyledHeader>
        
    )
}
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

const StyledTable = styled.table`
    font-family: Arial, Helvetica, sans-serif;
    border-collapse: collapse;
    width: 100%;
`;

const StyledTh = styled.th`
    border: 1px solid #ffa5ab;
    padding: 2%;
    color: #f9dbbd;
    padding-top: 12px;
    padding-bottom: 12px;
    text-align: left;
    background-color: #a53860;
    color: white;
`;

const StyledDiv2 = styled.div`
    width: 80%;
    margin: auto;
    padding-top: 20%;
`;

const StyledH2 = styled.h2`
    text-align: left;
`;

export default function References(){
    return(
        <StyledMain>
            <title>References | Resume</title>
            <StyledDiv2>
                <StyledH2>References</StyledH2>  
                <hr></hr>

                <StyledTable>
                    <tr>
                        <StyledTh>Name</StyledTh>
                        <StyledTh>Email</StyledTh>
                        <StyledTh>Phone Number</StyledTh>
                    </tr>
                    <tr>
                        <StyledTh>RonAsia Rouse</StyledTh>
                        <StyledTh>rrouse@bu.edu</StyledTh>
                        <StyledTh>617-353-5543</StyledTh>
                    </tr>
                    <tr>
                        <StyledTh>Joseph Mercurio</StyledTh>
                        <StyledTh>joseph.mercurio@cyberark.com</StyledTh>
                        <StyledTh>603-417-9654</StyledTh>
                    </tr>
                    <tr>
                        <StyledTh>Jorge Cardenas</StyledTh>
                        <StyledTh>cardenasja75@gmail.com</StyledTh>
                        <StyledTh>910-546-9770</StyledTh>
                    </tr>
                </StyledTable>  
            </StyledDiv2>  
        </StyledMain>
    )
}
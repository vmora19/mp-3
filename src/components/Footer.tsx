import styled from "styled-components";

const StyledFooter = styled.footer`
    background-color: #450920;
    color: #f9dbbd;

    @media screen and (max-width: 750px){
        font-size: calc(2px + 1vw);
    }
`;

const StyledAnchor = styled.a`
    text-decoration: none;
    color: #f9dbbd;
`;

export default function Footer(){
    return(
        <StyledFooter>
            <footer>
                <p>All rights reserved by Valentina Mora  
                    <StyledAnchor href=""> Credits </StyledAnchor>
                     &#169;
                </p>
            </footer> 
        </StyledFooter>
        
    )
}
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

const StyledDiv = styled.div`
    display: flex;
    justify-content: space-between;
`;

const StyledP = styled.p`
    text-align:left;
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
    padding-top: 3%;
`;

const StyledH2 = styled.h2`
    text-align: left;
`;

export default function Experience(){
    return(
        <StyledMain>
            <title>Experience | Resume</title>  

            <StyledDiv2>
            <StyledH2>Experience</StyledH2>
            <hr></hr> 
                <StyledDiv>
                    <StyledLeft><strong>CyberArk |</strong> Remote</StyledLeft>
                    <StyledRight>May 2025 - Present</StyledRight> 
                </StyledDiv>
                <StyledP><em>Software Engineer Intern</em></StyledP>
                    
                <StyledUl>
                    <li>
                        Contributed 1,000+ lines of code to Conjur, CyberArk’s identity-security product, 
                        across both Conjur Cloud and Conjur Enterprise teams.
                    </li>
                    <li>
                        Created and maintained unit tests for 5+ controllers, improving test coverage and code 
                        reliability.
                    </li>
                    <li>
                        Built an automated Markdown fixer using remark-cli and remark-stringify, added configuration 
                        files for project-wide consistency, and containerized the tool with Docker for easy deployment.
                    </li>
                    <li>
                        Performed extensive ad-hoc testing of new feature branches, identifying and documenting bugs and 
                        edge cases to ensure high-quality releases.
                    </li>
                </StyledUl>
                <br></br>

                <StyledDiv>
                    <StyledLeft><strong>Boston University |</strong> Boston, MA</StyledLeft>
                    <StyledRight>Oct 2023 - May 2025</StyledRight> 
                </StyledDiv>
                <StyledP><em>Office Assitant</em></StyledP>
                    
                <StyledUl>
                    <li>
                        Supplied exceptional customer service by efficiently handling an average of
                        150 alumni inquiries and requests weekly, achieving a 100% overall happiness
                        report.
                    </li>
                    <li>
                        Designed and developed an average of 2-3 HTML webpages weekly for alumni events,
                        attracting an average of 100 registrations ensuring accessibility and engagement 
                        for the BU alumni community.
                    </li>
                    <li>
                        Distributed relevant information, alumni cards, and approved access to professional 
                        networking platforms, such as LinkedIn and BU Connects.
                    </li>
                </StyledUl>
                <br></br>
        
                <StyledDiv>
                    <StyledLeft><strong>City of Brownsville |</strong> Brownsville, TX</StyledLeft>
                    <StyledRight>May 2024 - August 2024</StyledRight> 
                </StyledDiv>
                <StyledP><em>IT Technician</em></StyledP>
                    
                    <StyledUl>
                        <li>
                            Played a key role in managing and resolving a major CrowdStrike outage affecting 
                            approximately 150 computers across City Hall and City Plaza, ensuring minimal disruption 
                            to city operations.
                        </li>
                        <li>
                            Installed and troubleshooted server connection to 20+ cameras via the MileStone app for 
                            departments such as the Metro, City Hall, and Brownsville Police.
                        </li>
                        <li>
                            Organized a conjoint effort to upgrade clock-in software, coordinating with various departments 
                            to ensure a smooth transition for over 1,200 employees while minimizing operational disruptions.
                        </li>
                    </StyledUl>
                <br></br>
            </StyledDiv2>   

            
        </StyledMain>
    )
}
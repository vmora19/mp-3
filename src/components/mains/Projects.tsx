import styled from "styled-components";
import { useState, useEffect } from "react";


const StyledMain = styled.main`
    background-color: #f9dbbd;
    height: 100vh;
    width: 70%;
    overflow-y: auto;
    font-size: calc(2px + 1vw);

    @media screen and (max-width: 750px){
        width: 100%;
    }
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
    padding-top: 5%;
`;

const StyledH2 = styled.h2`
    text-align: left;
`;

const StyledCalculator = styled.div`
    width: 80%;
    background-color: #a53860;
    margin: auto;
    color: white;
    padding: 10% 5%;
    border-radius: 25px;
    margin: 5% auto;
`;

const StyledCalculatorHeading = styled.h2`
    text-align: center;
    color: white;
    font-size: calc(8px + 2vw);
    padding-bottom: 10%;
`;

const StyledInput = styled.input`
    width: 25%;
`;

const StyledLabel = styled.label`
    font-size: calc(2px + 2vw);
`;

const StyledLabels = styled.div`
    margin-bottom: 8%;
`;

const StyledOperations = styled.div`
    margin-bottom: 8%;
`;

const StyledButton = styled.button`
    background-color: #da627d;
    border: none;
    color: white;
    padding: 3% 6%;
    text-align: center;
    text-decoration: none;
    font-size: calc(2px + 2vw);
`;

const StyledOutput = styled.h2<{ isNegative?: boolean }>`
    width: 75%;
    border-radius: 25px;
    margin: auto;
    padding-top: 8%;
    font-size: calc(10px + 2vw);
    color: ${(props) => (props.isNegative ? "red" : "white")};
`;

const StyledClearButton = styled.button`
    margin-bottom: 5%
`;


export default function Projects(){
    const [numOne, setnumOne] = useState("");
    const [numTwo, setnumTwo] = useState("");
    const [operation, setOperation] = useState("");
    const [result, setResult] = useState("");

    useEffect(() => {
        if (numOne !== "" && numTwo !== "" && operation) { //if we have numOne and numTwo and an operation
            
            //variable declaration
            const one = parseFloat(numOne);
            const two = parseFloat(numTwo);

            let out = "";
            switch (operation) {
                case "+": out = (one + two).toString(); break;
                case "-": out = (one - two).toString(); break;
                case "*": out = (one * two).toString(); break;
                case "/": out = two !== 0 ? (one / two).toString() : "NaN"; break;
                case "**": out = (one ** two).toString(); break;
                default: out = "";
            }
            setResult(out);
        } else { //otherwise there is nothing to do
            setResult("");
        }
    }, [numOne, numTwo, operation]); //re-render everytime these variables change

    const handleClear = () => { //function for clearing fields
        setnumOne("");
        setnumTwo("");
        setOperation("");
        setResult("");
    };

    return(
        <StyledMain>
            <title>Projects | Resume</title>
            <StyledDiv2>
                <StyledH2>Projects</StyledH2>   
                <hr></hr>

                <StyledDiv>
                    <StyledLeft><a href="https://github.com/jasons1142/Gradescope-Grade-Calculator-Extension" target="_blank">Gradescope Grade Calculator Chrome Extension</a></StyledLeft>
                    <StyledRight>Jul 2024</StyledRight> 
                </StyledDiv>
                <StyledUl>
                    <li>
                        Engineered Chrome extension deploying JavaScript and Chrome API to integrate with 
                        Gradescope, dynamically extracting assignment data and enabling students to efficiently
                        track and calculate grades.
                    </li>
                    <li>
                        Designed a user-friendly, responsive popup interface operating HTML, CSS, and JavaScript to
                        display assignment data and enable users to calculate average of selected assignments.
                    </li>
                    <li>
                        Optimized real-time data processing by handling asynchronous communication between popup and content 
                        scripts using Chrome messaging API, resulting in instant feedback on grade calculations.
                    </li>
                </StyledUl>
                <br></br>

                <StyledDiv>
                    <StyledLeft><a href="https://github.com/vmora19/URL-Shortener" target="_blank">URL Shortener</a></StyledLeft>
                    <StyledRight>May 2025</StyledRight> 
                </StyledDiv>
                
                <StyledUl>
                    <li>
                        Built a URL Shortener web application using Node.js with a MySQL backend, fully containerized 
                        with Docker for easy deployment.
                    </li>
                    <li>
                        Implemented RESTful API endpoints: GET to retrieve stored URLs, POST to create custom shortened URLs, 
                        and DELETE to remove links from the database.
                    </li>
                    <li>
                        Generated unique 6-character short codes to map long URLs, ensuring efficient and collision-resistant 
                        redirects.
                    </li>
                </StyledUl>
                <br></br>

                <StyledDiv>
                    <StyledLeft><a href="https://github.com/sscileppi/cs411-final-project" target="_blank">Weather Bites Snack Recommender Application</a></StyledLeft>
                    <StyledRight>Dec 2024</StyledRight> 
                </StyledDiv>
                
                <StyledUl>
                    <li>
                        Developed a weather-based snack recommendation app using Flask, SQL databases, and the 
                        OpenWeatherMap API to suggest snacks tailored to current weather conditions.
                    </li>
                    <li>
                        Enhanced user security by integrating SQLAlchemy to store sensitive user information, 
                        such as hashed passwords and salts, in a secure SQLite database.
                    </li>
                </StyledUl>
                <br/>

                <StyledCalculator>
                    <StyledCalculatorHeading>Calculator</StyledCalculatorHeading>
                    <StyledLabels>
                        <StyledLabel>Give me a number: </StyledLabel>
                        <StyledInput type="number"
                            value={numOne}
                            onChange={(e) => setnumOne(e.target.value)}/>
                        <br/>
                        <StyledLabel>Give me a number: </StyledLabel>
                        <StyledInput type="number"
                            value={numTwo}
                            onChange={(e) => setnumTwo(e.target.value)}/>
                        <br/>
                    </StyledLabels>
                    
                    <StyledOperations>
                    {["+", "-", "*", "/", "**"].map((op) => (
                            <StyledButton key={op} onClick={() => setOperation(op)}>
                                {op}
                            </StyledButton>
                        ))}
                    </StyledOperations>
                    
                    <StyledClearButton onClick={handleClear}>Clear</StyledClearButton>
                    <StyledOutput isNegative={parseFloat(result) < 0}>
                        {result !== "" ? `${result}` : ""}
                    </StyledOutput>
                </StyledCalculator>
            </StyledDiv2>
        </StyledMain>
    )
}
import React from "react";
import { useState, useEffect, useContext } from "react";


import { Box, styled } from "@mui/material";
import { DataContext } from "../contex/DataProvider";


const Result = () => {
  const [src, setSrc] = useState('');
  const { html, css, js } = useContext(DataContext);
  const srcCode = `
        <html>
            <body>${html}</body>
            <style>${css}</style>
            <script>${js}</script>
        </html>
    `;

 useEffect(() => {
        const timeout = setTimeout(() => {
            setSrc(srcCode);
        }, 1000);

        return () => clearTimeout(timeout);
    }, [ srcCode,html, css, js])

    const StyledBox = styled(Box)`
  padding-top: 20px;
   height: 41vh;
`;




  return (
    <StyledBox >
      <iframe
        srcDoc={src}
        title="output"
        sandbox="allow-scripts"
        frameBorder="0"
        width="100%"
        height="100%"
      />
    </StyledBox>
  );
};

export default Result;

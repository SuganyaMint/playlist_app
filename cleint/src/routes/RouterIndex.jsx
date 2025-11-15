import React, { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { RouterModel } from "../routes/RouterModel";
import Navber from "../components/Navber";
import { ThemeProvider  } from "../ThemeContext";     


function RouterIndex() {
  return (
    <ThemeProvider>
    <Navber/>
      <Routes>
        {RouterModel.length > 0 ? (
          <>
            {RouterModel.map((res, i) => (
              <Route
                key={i}
                path={res.routerPath}
                element={res.routerComponent}
              />
            ))}
          </>
        ) : (
          <></>
        )}
      </Routes>
    </ThemeProvider>
  );
}

export default RouterIndex;
import Slider from '@mui/material/Slider'
import React, { useState } from "react";

interface RatingSliderProps {
  title: string;
  marks: { value: number; label: string; }[];
  handleChange: (event: Event, value: number) => void;
}

function RatingSlider({ title, marks, handleChange }: RatingSliderProps) { 
  return <Slider
    aria-label={title}
    defaultValue={3}
    valueLabelDisplay="auto"
    shiftStep={0.5}
    step={0.1}
    min={1}
    max={5}
    marks={marks}
    valueLabelFormat={(val, idx) => val.toFixed(1)}
    onChange={handleChange}
  />
}

export default RatingSlider;
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CV {
  name: string;
  updatedAt: string;
  status: 'Optimized' | 'Processing' | 'Needs Review';
  matches: number;
}

interface CVState {
  cvs: CV[];
  activeCV: CV | null;
  loading: boolean;
}

const initialState: CVState = {
  cvs: [
    {
      name: "Nguyen_Van_A_Frontend.pdf",
      updatedAt: "Oct 24, 2023",
      status: "Optimized",
      matches: 12,
    },
    {
      name: "Tran_Thi_B_Fullstack.pdf",
      updatedAt: "Oct 22, 2023",
      status: "Processing",
      matches: 0,
    },
  ],
  activeCV: null,
  loading: false,
};

const cvSlice = createSlice({
  name: 'cv',
  initialState,
  reducers: {
    setCvs: (state, action: PayloadAction<CV[]>) => {
      state.cvs = action.payload;
    },
    setActiveCV: (state, action: PayloadAction<CV | null>) => {
      state.activeCV = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setCvs, setActiveCV, setLoading } = cvSlice.actions;
export default cvSlice.reducer;

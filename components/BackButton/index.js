import React from 'react';
import { useRouter } from 'next/router';
import { StyledBackButton } from './styled';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const BackButton = () => {
  const router = useRouter();
  const isStudyPage = router.pathname === '/Study';

  const handleBack = () => {
    if (!isStudyPage) {
      router.back();
    }
  };

  return (
    <StyledBackButton 
      variant="contained" 
      onClick={handleBack} 
      disabled={isStudyPage}
    >
      <ArrowBackIcon />
    </StyledBackButton>
  );
};

export default BackButton;

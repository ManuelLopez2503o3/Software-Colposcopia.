import { Box, Tabs, Tab, Typography, Icon } from '@mui/material';
import { boxStyle, BoxStyle1,  BoxStyle2, IconStyle, TypograpfyStyle, TabStyle, BoxStyle3, BoxStyle4 } from './tabsStyle';
import { tabStylesFormStudy } from './tabsStyle';

const TabsVertical = ({ tabs, activeTab, onTabChange, photos }) => {
  const handleTabChange = (event, newValue) => {
    onTabChange(newValue);
  };

  return (
    <Box sx={boxStyle}>
      <Box
        sx={BoxStyle1}
      >
        <Tabs
          orientation="vertical"
          value={activeTab}
          onChange={handleTabChange}
          aria-label="Vertical tabs"
          sx={tabStylesFormStudy}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.name}
              label={
                <Box sx={BoxStyle2}>
                  <Icon sx={IconStyle}>{tab.icon}</Icon>
                  <Typography sx={TypograpfyStyle}>
                    {tab.label}
                  </Typography>
                </Box>
              }
              value={tab.name}
              sx={TabStyle}
            />
          ))}
        </Tabs>
      </Box>
      <Box sx={BoxStyle3}>
        {tabs.map(
          (tab) =>
            activeTab === tab.name && (
              <Box key={tab.name} sx={BoxStyle4}>
                {tab.name === 'FormStudy' ? (
                  React.createElement(tab.content, {
                    photos: photos,
                  })
                ) : (
                  tab.content
                )}
              </Box>
            )
        )}
      </Box>
    </Box>
  );
};

export default TabsVertical;

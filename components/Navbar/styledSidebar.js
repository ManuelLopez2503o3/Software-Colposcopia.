import styled from 'styled-components';
import { Box, IconButton, Drawer } from '@mui/material';

export const SidebarContainer = styled.div`
    position: fixed; 
    top: 0; 
    left: 0; 
    width: 100%; 
    z-index: 1000; 
    display: flex; 
    align-items: center; 
    background-color: white; 
    padding: 10px 20px; 
    margin-top: 50px; 
    box-shadow: 0 0 25px #dcdcdc;
    font-style: italic;

    .logo {
        margin-left: 150px; 
        margin-right: 50px;
        max-width: 100px; 
    }

    .actions {
        display: flex; 
        align-items: center; 
        margin-left: auto; 
        nav {
            display: flex; 
            align-items: center; 
            ul.menuHorizontal {
                display: flex; 
                list-style: none; 
                padding: 0; 
                margin: 0; 
                li {
                    position: relative; 
                    margin-right: 20px; 
                    a {
                        text-decoration: none; 
                        color: black; 
                        padding: 10px; 
                        display: flex; 
                        align-items: center; 
                        transition: background-color 0.3s; 
                        border-radius: 10px;
                        &:hover {
                            background-color: #157EBF; 
                            color: white !important;
                            border-radius: 10px;
                        }
                    }
                    .submenu {
                        display: none; 
                        position: absolute; 
                        background-color: #E2EDF5; 
                        list-style: none; 
                        padding: 0; 
                        margin: 0; 
                        z-index: 1; 
                        li {
                            margin: 0; 
                        }

                    }
                    &:hover .submenu {
                        display: block; 
                    }
                }
            }
        }
    }
`;

export const CustomBox = styled(Box)`
    display: flex;
    margin-left: auto;
    @media (max-width: 600px) {
        display: none;
    }
`;

export const CustomIconButton = styled(IconButton)`
    display: flex;
    position: absolute;
    right: 50px;
    top: 10px;
    color: black;

    @media (min-width: 600px) {
        display: none;
    }
`;

export const CustomDrawer = styled(Drawer)`
    .MuiPaper-root {
        width: 250px;
        background-color: white;
        padding: 16px;
    }
`;
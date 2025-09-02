import styled from 'styled-components';



const Header = () => {

    const HeadingTitle = styled.header`
    color: white;
    font-size: 20px;

    `;

    const Title= styled.h1`
        color: white;
        font-weight: normal;
        font-size: 24px;
        font-style: italic;
    `


    const NavContainer = styled.ul`
    display: flex;
    align-items: center;
    gap: 10px;
    list-style-type: none;
    `

    const NavItems = styled.li`
        cursor: pointer;
    `

    return(
        <HeadingTitle>
            <Title>Title</Title>
            <nav>
                <NavContainer>
                    <NavItems>Home</NavItems>
                    <NavItems>About</NavItems>
                    <NavItems>Contact</NavItems>
                </NavContainer>
            </nav>
        </HeadingTitle>
    )
}

export default Header;
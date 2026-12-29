import { NewsFeed } from '@boktor-apps/boktor-playground/features/news-feed';
import { TodoApp } from '@boktor-apps/boktor-playground/features/todo-app';
import { VirtualList } from '@boktor-apps/boktor-playground/features/list-virtual';
import styled from 'styled-components';
const RootContainer = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px;
`;

const f = {
  name: undefined,
  phoneNumber: undefined,
  email: undefined,
};

export function App() {
  return (
    <RootContainer>
      {/* <FolderBlobProvider>
        <DataTreeContainer />
        <RichForm values={f} />
      </FolderBlobProvider> */}
      <NewsFeed />
      <TodoApp />
      <VirtualList />
    </RootContainer>
  );
}

export default App;

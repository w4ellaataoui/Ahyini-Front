import { gql } from "@apollo/client";

export const QUIZ_RESULTS = gql`
  mutation ($quiz_id: ID!, $responses: [ResponseInput]!, $duration: Float!) {
    playQuiz(quiz_id: $quiz_id, responses: $responses, duration: $duration)
  }
`;

export const SUBMIT_COLORING = gql`
  mutation ($coloring_id: ID!, $img_result: Upload!, $duration: Float!) {
    playColoring(
      coloring_id: $coloring_id
      img_result: $img_result
      duration: $duration
    )
  }
`;
export const SUBMIT_GAME = gql`
  mutation ($game_id: ID!, $duration: Float!) {
    playGame(game_id: $game_id, duration: $duration)
  }
`;

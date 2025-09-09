import React from "react";
import { UseFormSetError } from "react-hook-form";
import { ApolloError } from "@apollo/client";

export interface ValidationError {
  field: string;
  message: string[];
}

function useApolloValidationErrorsToFormHook(
  error: ApolloError | undefined,
  setError: UseFormSetError<any>
): void {
  const [validationErrors, setValidationErrors] =
    React.useState<[ValidationError?]>();
  React.useEffect(() => {
    if (validationErrors && validationErrors.length > 0) {
      validationErrors.forEach(
        (validationError: ValidationError | undefined) => {
          if (validationError) {
            setError(validationError.field, {
              type: "required",
              message: validationError.message.toString(),
            });
          }
        }
      );
    }
  }, [validationErrors]);

  React.useEffect(() => {
    let _validationErrors: [ValidationError?] = [];
    if (error && error.graphQLErrors) {
      if (error.graphQLErrors[0] && error.graphQLErrors[0].extensions) {
        if (error.graphQLErrors[0].extensions.validation) {
          //@ts-ignore
          Object.entries(error.graphQLErrors[0].extensions.validation).forEach(
            (key: any[]): void => {
              if (key instanceof Array && key.length > 0) {
                let field: string = key[0];
                if (field.includes(".")) {
                  field = field.substr(field.indexOf(".") + 1);
                }

                const validationMessage: string[] = key[1];
                _validationErrors.push({
                  field: field,
                  message: validationMessage,
                });
              }
            }
          );
        }
      }
    }

    if (_validationErrors.length > 0) {
      setValidationErrors(_validationErrors);
    }
  }, [error]);
}

export default useApolloValidationErrorsToFormHook;

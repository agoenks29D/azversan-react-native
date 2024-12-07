import axios from 'axios';
import Config from 'react-native-config';
import {MMKV} from 'react-native-mmkv';

export interface ValidationError {
  /**
   * Object that was validated.
   *
   * OPTIONAL - configurable via the ValidatorOptions.validationError.target option
   */
  target?: Record<string, any>;
  /**
   * Object's property that hasn't passed validation.
   */
  property: string;
  /**
   * Value that haven't pass a validation.
   *
   * OPTIONAL - configurable via the ValidatorOptions.validationError.value option
   */
  value?: any;
  /**
   * Constraints that failed validation with error messages.
   */
  constraints?: {
    [type: string]: string;
  };
  /**
   * Contains all nested validation errors of the property.
   */
  children?: ValidationError[];
  /**
   * A transient set of data passed through to the validation result for response mapping
   */
  contexts?: {
    [type: string]: any;
  };
}

export interface ICoreAPIErrorFormat {
  /**
   * HTTP error code or a custom error code.
   */
  code: number;

  /**
   * A readable error message for developer debugging.
   */
  error?: string;

  /**
   * An error message intended for the end user.
   */
  message?: string;

  /**
   * A list of validation error items.
   */
  errorItems?: ValidationError[];
}

export const CoreAPI = axios.create({
  baseURL: 'http://192.168.100.184:3000/api',
});

export const storage = new MMKV();

export const CoreAPIURL = Config.API_URL;

console.log('CONFIG', Config.API_URL);

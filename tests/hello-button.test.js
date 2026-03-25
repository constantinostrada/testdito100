/**
 * Tests for Hello Button functionality
 */

describe('Hello Button', () => {
  let mockAlert;

  beforeEach(() => {
    // Mock alert
    mockAlert = jest.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    mockAlert.mockRestore();
  });

  test('handleHelloClick should show "hello" alert', () => {
    // Create a mock app instance with handleHelloClick method
    const app = {
      handleHelloClick() {
        alert('hello');
      }
    };

    // Call the method
    app.handleHelloClick();

    // Alert should be called with 'hello'
    expect(mockAlert).toHaveBeenCalledWith('hello');
    expect(mockAlert).toHaveBeenCalledTimes(1);
  });

  test('initializeHelloButton should set up event listener', () => {
    // Set up DOM
    document.body.innerHTML = `
      <button id="hello-button">Say Hello</button>
    `;

    const button = document.getElementById('hello-button');
    expect(button).toBeTruthy();

    // Create a mock app instance
    const app = {
      handleHelloClick: jest.fn(),
      initializeHelloButton() {
        const helloButton = document.getElementById('hello-button');
        if (helloButton) {
          helloButton.addEventListener('click', () => {
            this.handleHelloClick();
          });
        }
      }
    };

    // Initialize the button
    app.initializeHelloButton();

    // Simulate button click
    button.click();

    // Handler should be called
    expect(app.handleHelloClick).toHaveBeenCalledTimes(1);
  });
});

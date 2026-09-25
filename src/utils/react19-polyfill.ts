// React 19 compatibility polyfill for react-quill
if (typeof window !== "undefined") {
  // Polyfill for ReactDOM.findDOMNode which was removed in React 19
  const setupReactDOMPolyfill = () => {
    try {
      const ReactDOM = require("react-dom");
      
      if (!ReactDOM.findDOMNode) {
        ReactDOM.findDOMNode = (node: any) => {
          // If it's already a DOM node, return it
          if (node && node.nodeType === 1) {
            return node;
          }
          
          // If it's a React ref with current property
          if (node && node.current && node.current.nodeType === 1) {
            return node.current;
          }
          
          // If it's a React component instance, try to get the DOM node
          if (node && node._reactInternalFiber) {
            // Legacy React internal structure
            let fiber = node._reactInternalFiber;
            while (fiber) {
              if (fiber.stateNode && fiber.stateNode.nodeType === 1) {
                return fiber.stateNode;
              }
              fiber = fiber.child;
            }
          }
          
          // If it's a React 18+ fiber node
          if (node && node._reactInternalInstance) {
            let instance = node._reactInternalInstance;
            while (instance) {
              if (instance.stateNode && instance.stateNode.nodeType === 1) {
                return instance.stateNode;
              }
              instance = instance.child;
            }
          }
          
          // Fallback: return null if we can't find a DOM node
          return null;
        };
      }
    } catch (error) {
      console.warn("Could not setup ReactDOM polyfill:", error);
    }
  };

  // Setup the polyfill immediately
  setupReactDOMPolyfill();
}

export {};

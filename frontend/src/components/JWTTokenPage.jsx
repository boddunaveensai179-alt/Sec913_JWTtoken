import { useState } from 'react';
import { apibaseurl } from '../lib';
import '../styles/JWTTokenPage.css';

const JWTTokenPage = () => {
    // State for generating token
    const [generateForm, setGenerateForm] = useState({
        name: '',
        dob: '',
        place: ''
    });

    const [generatedToken, setGeneratedToken] = useState('');
    const [generateLoading, setGenerateLoading] = useState(false);
    const [generateError, setGenerateError] = useState('');
    const [generateSuccess, setGenerateSuccess] = useState('');

    // State for verifying token
    const [verifyForm, setVerifyForm] = useState({
        token: ''
    });

    const [verifyResult, setVerifyResult] = useState(null);
    const [verifyLoading, setVerifyLoading] = useState(false);
    const [verifyError, setVerifyError] = useState('');

    // Generate JWT Token
    const handleGenerateToken = async (e) => {
        e.preventDefault();
        setGenerateError('');
        setGenerateSuccess('');

        // Validation
        if (!generateForm.name || !generateForm.dob || !generateForm.place) {
            setGenerateError('All three fields (Name, DOB, Place) are required');
            return;
        }

        setGenerateLoading(true);

        try {
            const response = await fetch(apibaseurl + '/authservice/generatetoken', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    field1: generateForm.name,
                    field2: generateForm.dob,
                    field3: generateForm.place
                })
            });

            const data = await response.json();

            if (response.ok && data.token) {
                setGeneratedToken(data.token);
                setGenerateSuccess('JWT Token generated successfully!');
                // Copy token to verify field automatically
                setVerifyForm({ token: data.token });
            } else {
                setGenerateError(data.message || 'Failed to generate token');
                setGeneratedToken('');
            }
        } catch (error) {
            setGenerateError('Error: ' + error.message);
            setGeneratedToken('');
        } finally {
            setGenerateLoading(false);
        }
    };

    // Verify JWT Token
    const handleVerifyToken = async (e) => {
        e.preventDefault();
        setVerifyError('');
        setVerifyResult(null);

        if (!verifyForm.token) {
            setVerifyError('Token is required');
            return;
        }

        setVerifyLoading(true);

        try {
            const response = await fetch(apibaseurl + '/authservice/verifytoken', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Token': verifyForm.token
                },
                body: JSON.stringify({
                    token: verifyForm.token
                })
            });

            const data = await response.json();

            if (response.ok) {
                setVerifyResult({
                    success: true,
                    field1: data.field1 || 'N/A',
                    field2: data.field2 || 'N/A',
                    field3: data.field3 || 'N/A',
                    message: 'Token is valid!'
                });
            } else {
                setVerifyResult({
                    success: false,
                    message: data.message || 'Token verification failed',
                    error: data.error || 'Invalid token'
                });
                setVerifyError(data.message || 'Token verification failed');
            }
        } catch (error) {
            setVerifyError('Error: ' + error.message);
            setVerifyResult({
                success: false,
                message: 'Error occurred during verification',
                error: error.message
            });
        } finally {
            setVerifyLoading(false);
        }
    };

    // Copy token to clipboard (shows temporary success message)
    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(generatedToken);
            setGenerateSuccess('Token copied to clipboard!');
            setTimeout(() => setGenerateSuccess(''), 2000);
        } catch (err) {
            setGenerateError('Failed to copy token: ' + (err.message || err));
        }
    };

    // Test with wrong token
    const testWrongToken = async () => {
        const wrongToken = generatedToken + 'WRONG_SUFFIX';
        setVerifyForm({ token: wrongToken });
        setVerifyError('');
        setVerifyResult(null);
        setVerifyLoading(true);

        try {
            const response = await fetch(apibaseurl + '/authservice/verifytoken', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Token': wrongToken
                },
                body: JSON.stringify({
                    token: wrongToken
                })
            });

            const data = await response.json();

            setVerifyResult({
                success: false,
                message: data.message || 'Token verification failed',
                error: data.error || 'Invalid token',
                statusCode: response.status
            });
            
            if (!response.ok) {
                setVerifyError('Wrong token rejected - ' + (data.message || 'Invalid token'));
            }
        } catch (error) {
            setVerifyError('Error: ' + error.message);
            setVerifyResult({
                success: false,
                message: 'Error occurred during verification',
                error: error.message
            });
        } finally {
            setVerifyLoading(false);
        }
    };

    return (
        <div className="jwt-container">
            <h1>JWT Token Lab</h1>
            <p className="jwt-description">Generate a signed JWT from three values, then decode it — or try a wrong token to see how the server responds.</p>

            <div className="jwt-content">
                {/* Generate Token Section */}
                <div className="section generate-section">
                    <h2>Generate JWT Token</h2>
                    <form onSubmit={handleGenerateToken} className="form">
                        <div className="form-group">
                            <label>Name:</label>
                            <input
                                type="text"
                                value={generateForm.name}
                                onChange={(e) => setGenerateForm({ ...generateForm, name: e.target.value })}
                                placeholder="Enter your name"
                                className="input"
                            />
                        </div>

                        <div className="form-group">
                            <label>Date of Birth:</label>
                            <input
                                type="date"
                                value={generateForm.dob}
                                onChange={(e) => setGenerateForm({ ...generateForm, dob: e.target.value })}
                                className="input"
                            />
                        </div>

                        <div className="form-group">
                            <label>Place:</label>
                            <input
                                type="text"
                                value={generateForm.place}
                                onChange={(e) => setGenerateForm({ ...generateForm, place: e.target.value })}
                                placeholder="Enter your place"
                                className="input"
                            />
                        </div>

                        <button type="submit" disabled={generateLoading} className="btn btn-primary">
                            {generateLoading ? 'Generating...' : '⚡ Generate JWT'}
                        </button>
                    </form>

                    {generateError && <div className="error-message">{generateError}</div>}
                    {generateSuccess && <div className="success-message">{generateSuccess}</div>}

                    {generatedToken && (
                        <div className="token-display">
                            <h3>JWT TOKEN</h3>
                            <div className="token-box">
                                <p className="token-text">{generatedToken}</p>
                                <button onClick={copyToClipboard} className="copy-btn">
                                    Copy
                                </button>
                            </div>
                            <p className="token-hint">This token has 3 parts separated by dots — header · payload · signature</p>
                        </div>
                    )}
                </div>

                {/* Verify Token Section */}
                <div className="section verify-section">
                    <h2>Decode / Verify Token</h2>
                    <form onSubmit={handleVerifyToken} className="form">
                        <div className="form-group">
                            <label>PASTE JWT TOKEN</label>
                            <textarea
                                value={verifyForm.token}
                                onChange={(e) => setVerifyForm({ token: e.target.value })}
                                placeholder="Paste JWT token here"
                                className="input textarea"
                                rows="4"
                            />
                        </div>

                        <div className="button-group">
                            <button type="submit" disabled={verifyLoading} className="btn btn-primary">
                                {verifyLoading ? 'Verifying...' : 'Send to Server & Decode'}
                            </button>
                            {generatedToken && (
                                <button
                                    type="button"
                                    onClick={testWrongToken}
                                    disabled={verifyLoading}
                                    className="btn btn-danger"
                                >
                                    Test Wrong Token
                                </button>
                            )}
                        </div>
                    </form>

                    {verifyError && <div className="error-message">{verifyError}</div>}

                    {verifyResult && (
                        <div className={`result-display ${verifyResult.success ? 'success' : 'error'}`}>
                            <h3>{verifyResult.success ? '✓ Valid Token' : '✗ Invalid token signature — token was tampered or generated with a different key'}</h3>
                            <p><strong>Message:</strong> {verifyResult.message}</p>
                            
                            {verifyResult.success && (
                                <div className="decoded-data">
                                    <h4>Decoded Data:</h4>
                                    <ul>
                                        <li><strong>Name:</strong> {verifyResult.field1}</li>
                                        <li><strong>DOB:</strong> {verifyResult.field2}</li>
                                        <li><strong>Place:</strong> {verifyResult.field3}</li>
                                    </ul>
                                </div>
                            )}

                            {!verifyResult.success && (
                                <div className="error-details">
                                    <p><strong>Error:</strong> {verifyResult.error}</p>
                                    {verifyResult.statusCode && (
                                        <p><strong>Status Code:</strong> {verifyResult.statusCode}</p>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JWTTokenPage;

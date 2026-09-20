sudo docker run -d --name sparrest --restart unless-stopped \
  -p 127.0.0.1:8000:8000 \
  --env-file ~/sparrest.env \
  -v ~/sparrest-data:/app/data \
  -v ~/sparrest-uploads:/app/public \
  sparrest
